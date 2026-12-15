import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { execFile } from "node:child_process";
const START_TIME_TOLERANCE_MS = 30_000;
function isPidAlive(pid) {
    if (!Number.isInteger(pid) || pid <= 0)
        return false;
    try {
        process.kill(pid, 0);
        return true;
    }
    catch {
        return false;
    }
}
function processStartTimeMs(pid) {
    return new Promise((resolve) => {
        if (process.platform === "win32") {
            const script = `(Get-Process -Id ${pid}).StartTime.ToUniversalTime().ToString('o')`;
            execFile("powershell.exe", ["-NoProfile", "-NonInteractive", "-Command", script], { timeout: 3_000, windowsHide: true }, (error, stdout) => {
                if (error) return resolve(null);
                const value = Date.parse(String(stdout).trim());
                resolve(Number.isFinite(value) ? value : null);
            });
            return;
        }
        execFile("ps", ["-o", "lstart=", "-p", String(pid)], { timeout: 3_000 }, (error, stdout) => {
            if (error) return resolve(null);
            const value = Date.parse(String(stdout).trim());
            resolve(Number.isFinite(value) ? value : null);
        });
    });
}
async function isLockOwnerAlive(pid, owner) {
    if (!isPidAlive(pid)) return false;
    const recordedIso = typeof owner?.startedAt === "string" ? owner.startedAt : null;
    if (!recordedIso) return true;
    const recordedMs = Date.parse(recordedIso);
    if (!Number.isFinite(recordedMs)) return true;
    let actualMs = null;
    try {
        actualMs = await processStartTimeMs(pid);
    }
    catch {
        actualMs = null;
    }
    if (actualMs == null) return true;
    // The owner process must already have existed when the lock was acquired.
    // A PID that now belongs to a process started after the lock was written is
    // a recycled PID (e.g. an unrelated program launched after a crash), so the
    // lock is stale and may be quarantined.
    return actualMs <= recordedMs + START_TIME_TOLERANCE_MS;
}
function parseOwner(raw) {
    try {
        const value = JSON.parse(raw);
        if (!Number.isInteger(value.pid) ||
            Number(value.pid) <= 0 ||
            typeof value.nonce !== "string" ||
            !/^[a-f0-9-]{16,80}$/i.test(value.nonce) ||
            typeof value.startedAt !== "string") {
            return null;
        }
        return value;
    }
    catch {
        return null;
    }
}
function parseOwnerPid(raw) {
    const owner = parseOwner(raw);
    if (owner)
        return owner.pid;
    // Migration guard for pre-nonce injector.lock files. They cannot be safely
    // released by this implementation, but a live legacy pid must still block
    // takeover instead of creating two injectors.
    try {
        const value = JSON.parse(raw);
        const pid = Number(value?.pid);
        return Number.isInteger(pid) && pid > 0 ? pid : null;
    }
    catch {
        return null;
    }
}
/**
 * Cross-process lease acquired with O_EXCL (`wx`).
 *
 * The nonce prevents one same-pid owner from releasing another lock. Dead or
 * stale malformed owners are quarantined before retrying, so takeover never
 * uses a read-then-overwrite window.
 */
export async function acquireFileLock(filePath, opts = {}) {
    const resolved = path.resolve(filePath);
    await fs.mkdir(path.dirname(resolved), { recursive: true });
    const staleMs = Math.max(1_000, opts.staleMs ?? 120_000);
    const owner = {
        pid: process.pid,
        nonce: crypto.randomUUID(),
        startedAt: new Date().toISOString(),
        ...(opts.purpose ? { purpose: opts.purpose } : {}),
    };
    for (let attempt = 0; attempt < 8; attempt += 1) {
        try {
            const handle = await fs.open(resolved, "wx", 0o600);
            try {
                await handle.writeFile(`${JSON.stringify(owner, null, 2)}\n`, "utf8");
                await handle.sync();
            }
            catch (error) {
                await handle.close().catch(() => { });
                await fs.rm(resolved, { force: true }).catch(() => { });
                throw error;
            }
            let released = false;
            return {
                owner,
                async release() {
                    if (released)
                        return;
                    released = true;
                    try {
                        const raw = await fs.readFile(resolved, "utf8");
                        const current = parseOwner(raw);
                        if (current?.nonce !== owner.nonce)
                            return;
                    }
                    catch {
                        return;
                    }
                    finally {
                        await handle.close().catch(() => { });
                    }
                    try {
                        const raw = await fs.readFile(resolved, "utf8");
                        if (parseOwner(raw)?.nonce === owner.nonce) {
                            await fs.rm(resolved, { force: true });
                        }
                    }
                    catch {
                        /* already released/taken over */
                    }
                },
            };
        }
        catch (error) {
            const code = error && typeof error === "object" && "code" in error
                ? String(error.code)
                : "";
            if (code !== "EEXIST")
                throw error;
        }
        let raw = "";
        let age = 0;
        try {
            const [text, stat] = await Promise.all([
                fs.readFile(resolved, "utf8"),
                fs.stat(resolved),
            ]);
            raw = text;
            age = Date.now() - stat.mtimeMs;
        }
        catch {
            continue;
        }
        const existing = parseOwner(raw);
        const existingPid = parseOwnerPid(raw);
        if (existingPid != null && (await isLockOwnerAlive(existingPid, existing))) {
            throw new Error(`Another ${opts.purpose ?? "operation"} is running (pid ${existingPid}).`);
        }
        if (!existing && age <= staleMs) {
            throw new Error(`Another ${opts.purpose ?? "operation"} may be starting; lock owner is not readable yet.`);
        }
        const quarantine = `${resolved}.stale-${process.pid}-${crypto.randomUUID()}`;
        try {
            await fs.rename(resolved, quarantine);
            const movedRaw = await fs.readFile(quarantine, "utf8").catch(() => "");
            if (movedRaw !== raw) {
                await fs.rename(quarantine, resolved).catch(() => { });
                continue;
            }
            await fs.rm(quarantine, { force: true });
        }
        catch {
            await fs.rm(quarantine, { force: true }).catch(() => { });
        }
    }
    throw new Error(`Could not acquire ${opts.purpose ?? "file"} lock.`);
}
//# sourceMappingURL=file-lock.js.map
