import path from "node:path";
import { assertSafeBasename } from "./media-validation.js";
/** Resolve a manifest source against the directory that owns managed files. */
export function resolveMediaSource(source, ownerDir) {
    if (source.kind === "local")
        return path.resolve(source.path);
    assertSafeBasename(source.file, "background.source.file");
    return path.join(ownerDir, source.file);
}
/** Resolve the primary image source, including legacy v1 manifests. */
export function resolveBackgroundImagePath(ownerDir, background) {
    if (background.type === "image" && background.source) {
        return resolveMediaSource(background.source, ownerDir);
    }
    return background.image ? path.join(ownerDir, background.image) : null;
}
/** Resolve the primary video source, including legacy v1 manifests. */
export function resolveBackgroundVideoPath(ownerDir, background) {
    if (background.type !== "video")
        return null;
    if (background.source)
        return resolveMediaSource(background.source, ownerDir);
    return background.video ? path.join(ownerDir, background.video) : null;
}
export function isLocalBackgroundSource(background) {
    return background.source?.kind === "local";
}
/** Resolve the optional light-tone image source (null for a light video). */
export function resolveBackgroundLightImagePath(ownerDir, background) {
    const light = background?.light;
    if (!light || light.type === "video")
        return null;
    if (light.source)
        return resolveMediaSource(light.source, ownerDir);
    return light.image ? path.join(ownerDir, light.image) : null;
}
/** Resolve the optional light-tone video source. */
export function resolveBackgroundLightVideoPath(ownerDir, background) {
    const light = background?.light;
    if (!light || light.type !== "video")
        return null;
    if (light.source)
        return resolveMediaSource(light.source, ownerDir);
    return light.video ? path.join(ownerDir, light.video) : null;
}
/** True when the light-tone variant points at an absolute local file. */
export function isLocalLightSource(background) {
    return background?.light?.source?.kind === "local";
}
/** Managed light filename that must travel with a snapshot or saved theme. */
export function managedLightFile(background) {
    const light = background?.light;
    if (!light)
        return null;
    if (light.source?.kind === "managed")
        return light.source.file;
    if (light.source?.kind === "local")
        return null;
    return light.type === "video" ? light.video ?? null : light.image ?? null;
}
/** Return the managed primary filename when a snapshot/theme must copy it. */
export function managedPrimaryFile(background) {
    if (background.source?.kind === "managed")
        return background.source.file;
    if (background.source?.kind === "local")
        return null;
    return background.type === "image"
        ? background.image ?? null
        : background.video ?? null;
}
//# sourceMappingURL=media-source.js.map