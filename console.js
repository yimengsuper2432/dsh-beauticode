(() => {
  "use strict";
  if (window.__beauticodeConsoleLoaded) return;
  window.__beauticodeConsoleLoaded = true;

  // Both rows take the same payloads: the dark row sets the primary wallpaper,
  // the light row only overrides the light-tone variant. Either can be a still
  // image or a looping video.
  const MEDIA_ACCEPT =
    ".jpg,.jpeg,.png,.webp,.avif,.mp4,.mov," +
    "image/jpeg,image/png,image/webp,image/avif,video/mp4,video/quicktime";

  const style = document.createElement("style");
  style.dataset.beauticodeConsole = "true";
  style.textContent = `
#beauticode-console-page{display:flex;flex-direction:column;gap:12px;max-width:720px;color:var(--dsw-alias-label-primary)}
#beauticode-console-page[hidden],#beauticode-console-page [hidden]{display:none !important}
#beauticode-console-page *{box-sizing:border-box;font-family:inherit}
#beauticode-console-page .bc-page-title{margin:0;font-size:18px;font-weight:600;line-height:26px}
#beauticode-console-page .bc-group{display:flex;flex-direction:column}
#beauticode-console-page .bc-row{display:flex;align-items:center;gap:8px;padding:16px 0;border-bottom:.5px solid var(--dsw-alias-border-l2)}
#beauticode-console-page .bc-row-text{display:flex;flex-direction:column;flex:1;gap:4px;min-width:0;padding-right:48px}
#beauticode-console-page .bc-row-title{color:var(--dsw-alias-label-primary);font-size:14px;font-weight:400;line-height:22px}
#beauticode-console-page .bc-row-desc{color:var(--dsw-alias-label-tertiary);font-size:12px;font-weight:400;line-height:18px}
#beauticode-console-page .bc-control{display:inline-flex;flex:none;align-items:center;gap:8px}
#beauticode-console-page .bc-pill{cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;min-width:72px;height:36px;padding:0 14px;border:0;border-radius:18px;background:var(--dsw-alias-bg-module-platform);color:var(--dsw-alias-label-primary);font:inherit;font-size:14px;font-weight:400;line-height:22px}
#beauticode-console-page .bc-pill:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}
#beauticode-console-page .bc-pill.on::before{content:"";flex:none;width:6px;height:6px;border-radius:50%;background:var(--dsw-alias-state-business-primary)}
#beauticode-console-page .bc-link{cursor:pointer;height:auto;padding:0;border:0;border-radius:6px;background:0 0;color:var(--dsw-alias-label-secondary);font:inherit;font-size:12px;line-height:18px;text-decoration:underline;text-underline-offset:3px}
#beauticode-console-page .bc-link:hover{color:var(--dsw-alias-label-primary)}
#beauticode-console-page .bc-slider{display:inline-flex;align-items:center;gap:8px;height:36px;padding:0 14px;border-radius:18px;background:var(--dsw-alias-bg-module-platform)}
#beauticode-console-page .bc-blur-slider{-webkit-appearance:none;appearance:none;width:120px;height:4px;margin:0;padding:0;border-radius:999px;background:var(--dsw-alias-border-l3);cursor:pointer}
#beauticode-console-page .bc-blur-slider::-webkit-slider-runnable-track{height:4px;border-radius:999px;background:var(--dsw-alias-border-l3)}
#beauticode-console-page .bc-blur-slider::-webkit-slider-thumb{-webkit-appearance:none;width:14px;height:14px;margin-top:-5px;border:.5px solid var(--dsw-alias-border-l4);border-radius:50%;background:var(--dsw-alias-bg-layer-1);box-shadow:var(--dsw-shadow-lv1);cursor:pointer}
#beauticode-console-page .bc-blur-value{min-width:2.6em;color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:18px;font-variant-numeric:tabular-nums;text-align:right}
#beauticode-console-page .bc-blur-reset,#beauticode-console-page .bc-dim-reset{cursor:pointer;display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;padding:0;border:0;border-radius:8px;background:0 0;color:var(--dsw-alias-label-tertiary)}
#beauticode-console-page .bc-blur-reset:hover,#beauticode-console-page .bc-dim-reset:hover{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-interactive-bg-hover)}
#beauticode-console-page .bc-dim-slider{-webkit-appearance:none;appearance:none;width:120px;height:4px;margin:0;padding:0;border-radius:999px;background:var(--dsw-alias-border-l3);cursor:pointer}
#beauticode-console-page .bc-dim-slider::-webkit-slider-runnable-track{height:4px;border-radius:999px;background:var(--dsw-alias-border-l3)}
#beauticode-console-page .bc-dim-slider::-webkit-slider-thumb{-webkit-appearance:none;width:14px;height:14px;margin-top:-5px;border:.5px solid var(--dsw-alias-border-l4);border-radius:50%;background:var(--dsw-alias-bg-layer-1);box-shadow:var(--dsw-shadow-lv1);cursor:pointer}
#beauticode-console-page .bc-dim-value{min-width:2.6em;color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:18px;font-variant-numeric:tabular-nums;text-align:right}
#beauticode-console-page .bc-btn:disabled{opacity:.38;cursor:default}
#beauticode-console-page .bc-msg{margin:0;color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:18px;overflow-wrap:anywhere}
#beauticode-console-page[data-busy="true"] .bc-page-title::before{content:"";display:inline-block;width:6px;height:6px;margin-right:6px;border-radius:50%;background:var(--dsw-alias-state-business-primary);animation:bc-pulse .9s steps(2,end) infinite}
@keyframes bc-pulse{50%{opacity:.25}}
#beauticode-console-file{position:fixed;left:-9999px;top:0;width:1px;height:1px;opacity:0;pointer-events:none}
div[role="dialog"][aria-modal="true"] nav button[data-bc-nav="console"]{box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:8px;width:100%;height:40px;padding:9px 16px 9px 12px;border:0;border-radius:12px;background:transparent;color:var(--dsw-alias-label-primary);font:inherit;font-size:14px;font-weight:400;line-height:22px;text-align:left}
div[role="dialog"][aria-modal="true"] nav button[data-bc-nav="console"] svg{flex:none;display:block}
div[role="dialog"][aria-modal="true"] nav button[data-bc-nav="console"]:hover{background:var(--dsw-specific-sidebar-nav-item-hover,var(--dsw-alias-interactive-bg-hover))}
div[role="dialog"][aria-modal="true"] nav button[data-bc-nav="console"][aria-current="true"]{background:var(--dsw-specific-sidebar-nav-item-active,var(--dsw-alias-interactive-bg-hover))}
div[role="dialog"][aria-modal="true"][data-bc-page="on"] div[data-slot="settings.section"]{display:none !important}
div[role="dialog"][aria-modal="true"][data-bc-page="on"] nav button[aria-current="true"]:not([data-bc-nav]){background:transparent}
div[role="dialog"][aria-modal="true"][data-bc-page="on"] nav button[aria-current="true"]:not([data-bc-nav]):hover{background:var(--dsw-specific-sidebar-nav-item-hover,var(--dsw-alias-interactive-bg-hover))}
`;
  document.head.append(style);

  // The settings dialog is React-rendered and owns its own active section, so we
  // cannot register a real settings page: dsh-beauticode ships no dsh.client
  // entry, and even with one the nav would still be React state. Instead we add
  // our own nav cell and our own section, then take over the visible area while
  // our cell is selected. See setPageActive() for the handoff.
  const navButton = document.createElement("button");
  navButton.type = "button";
  navButton.setAttribute("data-bc-nav", "console");
  navButton.innerHTML =
    '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">' +
    '<rect x="1.75" y="3.25" width="12.5" height="9.5" rx="2" stroke="currentColor" stroke-width="1.25"/>' +
    '<path d="M2.5 11.25 5.6 8.2a1 1 0 0 1 1.35 0L9.2 10.4l1.05-.95a1 1 0 0 1 1.3.04L13.5 11.3" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<circle cx="5.25" cy="6.25" r="1" fill="currentColor"/>' +
    "</svg>" +
    "<span>背景</span>";

  const page = document.createElement("div");
  page.id = "beauticode-console-page";
  page.hidden = true;
  page.innerHTML =
    '<h2 class="bc-page-title">背景</h2>' +
    '<p class="bc-msg" role="status" aria-live="polite" hidden></p>' +
    '<div class="bc-group">' +
    '<div class="bc-row" data-row="fullscreen"><div class="bc-row-text">' +
    '<span class="bc-row-title">全屏显示</span>' +
    '<span class="bc-row-desc">隐藏浏览器标签页和地址栏，Esc 退出</span>' +
    "</div>" +
    '<div class="bc-control"><button type="button" class="bc-btn bc-pill" data-act="fullscreen" aria-pressed="false">进入全屏</button></div></div>' +
    '<div class="bc-row"><div class="bc-row-text">' +
    '<span class="bc-row-title">功能面板不透明</span>' +
    '<span class="bc-row-desc">遮住设置、弹层和消息编辑栏后方的内容</span>' +
    '</div><div class="bc-control"><button type="button" class="bc-btn bc-pill on" data-act="readability" aria-pressed="true">已开</button></div></div>' +
    '<div class="bc-row"><div class="bc-row-text">' +
    '<span class="bc-row-title">背景阴影</span>' +
    '<span class="bc-row-desc">压暗背景，让内容更清楚</span>' +
    "</div>" +
    '<div class="bc-control">' +
    '<span class="bc-slider">' +
    '<input type="range" class="bc-dim-slider" min="0" max="100" step="1" value="0" aria-label="背景阴影"/>' +
    '<span class="bc-dim-value">自动</span>' +
    "</span>" +
    '<button type="button" class="bc-dim-reset" data-act="dim-reset" aria-label="恢复默认" title="恢复默认">' +
    '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">' +
    '<path d="M13.2 10.4A5.6 5.6 0 1 1 12.9 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>' +
    '<path d="M13.9 1.7 13.2 5.2l-3.5-.7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
    "</svg>" +
    "</button>" +
    "</div></div>" +
    '<div class="bc-row"><div class="bc-row-text">' +
    '<span class="bc-row-title">背景磨砂</span>' +
    '<span class="bc-row-desc">把背景画面磨砂化，界面不受影响</span>' +
    "</div>" +
    '<div class="bc-control">' +
    '<span class="bc-slider">' +
    '<input type="range" class="bc-blur-slider" min="0" max="100" step="1" value="0" aria-label="背景磨砂"/>' +
    '<span class="bc-blur-value">0%</span>' +
    "</span>" +
    '<button type="button" class="bc-blur-reset" data-act="blur-reset" aria-label="恢复默认" title="恢复默认">' +
    '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">' +
    '<path d="M13.2 10.4A5.6 5.6 0 1 1 12.9 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>' +
    '<path d="M13.9 1.7 13.2 5.2l-3.5-.7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
    "</svg>" +
    "</button>" +
    "</div></div>" +
    '<div class="bc-row"><div class="bc-row-text">' +
    '<span class="bc-row-title">声音</span>' +
    '<span class="bc-row-desc">播放视频背景的声音</span>' +
    "</div>" +
    '<div class="bc-control"><button type="button" class="bc-btn bc-pill" data-act="sound" aria-pressed="false">已关</button></div></div>' +
    "</div>" +
    '<div class="bc-group">' +
    '<div class="bc-row"><div class="bc-row-text">' +
    '<span class="bc-row-title">深色模式背景</span>' +
    '<span class="bc-row-desc" data-desc="media">支持图片和视频，不设置时使用 DSH 原生深色背景</span>' +
    "</div>" +
    '<div class="bc-control">' +
    '<button type="button" class="bc-btn bc-pill" data-act="media">选择文件</button>' +
    '<button type="button" class="bc-btn bc-pill" data-act="media-clear" hidden>移除</button>' +
    "</div></div>" +
    '<div class="bc-row"><div class="bc-row-text">' +
    '<span class="bc-row-title">浅色模式背景</span>' +
    '<span class="bc-row-desc" data-desc="media-light">支持图片和视频，不设置时使用 DSH 原生白色背景</span>' +
    "</div>" +
    '<div class="bc-control">' +
    '<button type="button" class="bc-btn bc-pill" data-act="media-light">选择文件</button>' +
    '<button type="button" class="bc-btn bc-pill" data-act="media-light-clear" hidden>移除</button>' +
    "</div></div>" +
    "</div>" +
    '<div class="bc-group">' +
    '<div class="bc-row"><div class="bc-row-text">' +
    '<span class="bc-row-title">清除背景</span>' +
    '<span class="bc-row-desc">恢复 DSH 默认外观</span>' +
    "</div>" +
    '<div class="bc-control"><button type="button" class="bc-btn bc-pill" data-act="clear">清除</button></div></div>' +
    "</div>";

  const fileInput = document.createElement("input");
  fileInput.id = "beauticode-console-file";
  fileInput.type = "file";
  fileInput.accept = MEDIA_ACCEPT;

  document.body.append(fileInput);

  const soundBtn = page.querySelector('[data-act="sound"]');
  const readabilityBtn = page.querySelector('[data-act="readability"]');
  const dimSlider = page.querySelector(".bc-dim-slider");
  const dimValue = page.querySelector(".bc-dim-value");
  const dimReset = page.querySelector('[data-act="dim-reset"]');
  const blurSlider = page.querySelector(".bc-blur-slider");
  const blurValue = page.querySelector(".bc-blur-value");
  const blurReset = page.querySelector('[data-act="blur-reset"]');
  const fullscreenRow = page.querySelector('[data-row="fullscreen"]');
  const fullscreenBtn = page.querySelector('[data-act="fullscreen"]');
  const msgEl = page.querySelector(".bc-msg");
  const mediaBtn = page.querySelector('[data-act="media"]');
  const lightMediaBtn = page.querySelector('[data-act="media-light"]');
  const lightClearBtn = page.querySelector('[data-act="media-light-clear"]');
  const clearBtn = page.querySelector('[data-act="media-clear"]');
  const mediaDesc = page.querySelector('[data-desc="media"]');
  const lightDesc = page.querySelector('[data-desc="media-light"]');
  const AUTO_DIM_PERCENT = 0;
  let busy = false;
  let hasPrimaryBackground = false;
  let hasLightBackground = false;
  let muted = true;
  // /ui/status reports whether the host lets the browser upload a managed copy.
  // It is true on every non-Windows platform, where /ui/pick can only answer
  // native_picker_unavailable. Cached here so the import buttons can decide
  // synchronously, inside the user gesture. Stay unset until that payload
  // arrives: treating the default as "Windows" would send the first macOS /
  // Linux click through /ui/pick and lose the gesture again.
  let importPolicyReady = false;
  let managedUploadAllowed = false;
  let dialogEl = null;
  let pageActive = false;

  // The shadow is always a real percentage: an untouched profile reads the same
  // 0% the stylesheet falls back to, so the slider, the label and the veil can
  // never disagree about which state the page is in.
  function renderDim() {
    const current = globalThis.BeauticodeBackgroundDim?.get?.() ?? null;
    const percent = current == null ? AUTO_DIM_PERCENT : Math.round(current * 100);
    dimSlider.value = String(percent);
    dimValue.textContent = `${percent}%`;
  }

  function renderReadability() {
    const enabled = globalThis.BeauticodeReadableSurfaces?.get?.() !== false;
    readabilityBtn.classList.toggle("on", enabled);
    readabilityBtn.textContent = enabled ? "已开" : "已关";
    readabilityBtn.setAttribute("aria-pressed", String(enabled));
  }

  function isOurs(node) {
    for (let el = node; el; el = el.parentElement ?? null) {
      if (String(el.id || "").startsWith("beauticode-")) return true;
    }
    return false;
  }

  // React renders the settings dialog only while it is open, and its class names
  // are build-generated hashes. Identify it structurally instead. Fail closed:
  // if any part of the signature is missing we inject nothing rather than guess
  // a container and land in the wrong place.
  function findSettingsDialog() {
    for (const el of document.querySelectorAll('[aria-modal="true"]')) {
      if (el.getAttribute("role") !== "dialog") continue;
      if (isOurs(el)) continue;
      if (!el.querySelector("nav")) continue;
      const anchors = el.querySelectorAll('[data-slot="settings.section"]');
      if (!anchors.length || !anchors[anchors.length - 1].parentElement) continue;
      return el;
    }
    return null;
  }

  // Never build a selector from aria-labelledby: React useId values look like
  // ":r1:" and are not valid CSS identifiers, so querySelector would throw.
  function findNavList(dialog, nav) {
    const titleId = dialog.getAttribute("aria-labelledby") || "";
    let fallback = null;
    for (const child of nav.children) {
      if (titleId && child.id === titleId) continue;
      if (child.querySelector("button")) return child;
      if (!fallback) fallback = child;
    }
    return fallback;
  }

  function lastChild(node) {
    return node.children[node.children.length - 1] ?? null;
  }

  // Idempotent: re-parents our two nodes only when React has moved or dropped
  // them, and reads no layout. Runs after every mutation batch.
  function mount(dialog) {
    const nav = dialog.querySelector("nav");
    if (!nav) return false;
    const list = findNavList(dialog, nav);
    if (!list) return false;
    const anchors = dialog.querySelectorAll('[data-slot="settings.section"]');
    const anchor = anchors[anchors.length - 1];
    const options = anchor.parentElement;
    if (!options) return false;
    if (navButton.parentElement !== list || lastChild(list) !== navButton) {
      list.append(navButton);
    }
    if (page.parentElement !== options || page.previousElementSibling !== anchor) {
      options.insertBefore(page, anchor.nextElementSibling);
    }
    return true;
  }

  function setPageActive(active) {
    if (active === pageActive && page.hidden === !active) return;
    pageActive = active;
    page.hidden = !active;
    if (!dialogEl) return;
    if (!active) {
      dialogEl.removeAttribute("data-bc-page");
      navButton.removeAttribute("aria-current");
      return;
    }
    dialogEl.setAttribute("data-bc-page", "on");
    navButton.setAttribute("aria-current", "true");
    renderReadability();
    renderDim();
  renderBlur();
    void refresh();
    const options = page.parentElement;
    if (options) options.scrollTop = 0;
  }

  function teardown() {
    if (dialogEl) dialogEl.removeEventListener?.("click", onDialogClick, true);
    dialogEl = null;
    pageActive = false;
    page.hidden = true;
    navButton.removeAttribute("aria-current");
    navButton.remove();
    page.remove();
  }

  // React changes its active section only from a nav-cell click, and buttons fire
  // click for keyboard activation too, so a capture-phase listener on the dialog
  // is a complete reverse switch — and it runs before React re-renders.

  // Mirrors renderDim(): the slider is the single source of truth and the value
  // label always shows the percentage that is actually applied.
  function renderBlur() {
    const current = globalThis.BeauticodeBackgroundBlur?.get?.() ?? 0;
    const percent = Math.round(current);
    if (blurSlider.value !== String(percent)) blurSlider.value = String(percent);
    const label = `${percent}%`;
    if (blurValue.textContent !== label) blurValue.textContent = label;
  }

  function onDialogClick(event) {
    if (!pageActive || !dialogEl) return;
    const nav = dialogEl.querySelector("nav");
    if (!nav || !nav.contains(event.target)) return;
    if (navButton.contains(event.target)) return;
    setPageActive(false);
  }

  function sync() {
    const found = findSettingsDialog();
    if (!found) {
      if (dialogEl) teardown();
      return;
    }
    if (found !== dialogEl) {
      // Closing and reopening settings mounts a brand-new dialog: reset to the
      // React page rather than restoring our section on a node React replaced.
      teardown();
      dialogEl = found;
      dialogEl.addEventListener("click", onDialogClick, true);
      void refresh();
    }
    if (!mount(dialogEl)) return;
    if (pageActive) {
      dialogEl.setAttribute("data-bc-page", "on");
      navButton.setAttribute("aria-current", "true");
      page.hidden = false;
    }
  }

  function showMessage(text) {
    if (!text) {
      msgEl.hidden = true;
      msgEl.textContent = "";
      return;
    }
    msgEl.hidden = false;
    msgEl.textContent = text;
  }

  function syncImportControls() {
    const locked = busy || !importPolicyReady;
    mediaBtn.disabled = locked;
    lightMediaBtn.disabled = locked;
    clearBtn.disabled = locked;
    lightClearBtn.disabled = locked;
    clearBtn.hidden = !hasPrimaryBackground;
    lightClearBtn.hidden = !hasLightBackground;
    mediaDesc.textContent = hasPrimaryBackground
      ? "深色主题模式下显示"
      : "支持图片和视频，不设置时使用 DSH 原生深色背景";
    lightDesc.textContent = hasLightBackground
      ? "浅色主题模式下显示"
      : "支持图片和视频，不设置时使用 DSH 原生白色背景";
  }

  function renderStatus(data) {
    if (!data?.ok) {
      if (data?.error) showMessage(data.error);
      syncImportControls();
      return;
    }
    if (typeof data?.importPolicy?.managedUploadAllowed === "boolean") {
      importPolicyReady = true;
      managedUploadAllowed = data.importPolicy.managedUploadAllowed === true;
    }
    hasPrimaryBackground = data.hasPrimary === true;
    hasLightBackground = data.hasLight === true;
    syncImportControls();
    muted = data.muted !== false;
    soundBtn.classList.toggle("on", !muted);
    soundBtn.textContent = muted ? "已关" : "已开";
    soundBtn.setAttribute("aria-pressed", muted ? "false" : "true");
  }

  async function request(path, init, options = {}) {
    const timeoutMs = options.timeoutMs === 0 ? 0 : options.timeoutMs || 45_000;
    const controller = timeoutMs > 0 ? new AbortController() : null;
    const timer = controller
      ? setTimeout(() => controller.abort(new Error("background_request_timeout")), timeoutMs)
      : null;
    try {
      const response = await fetch(path, {
        ...init,
        ...(controller ? { signal: controller.signal } : {}),
        headers: {
          ...(init?.headers || {}),
          ...(globalThis.__beauticodeTransport?.headers() ?? {}),
        },
      });
      const body = await response.json().catch(() => null);
      if (!response.ok || body?.ok === false) {
        const error = new Error(body?.error || `请求失败（${response.status}）`);
        error.status = response.status;
        error.code = body?.code || "";
        throw error;
      }
      return body;
    } catch (error) {
      if (controller?.signal.aborted) {
        // The browser only cancels its own fetch; a slow backend transaction
        // (managed-video copy or verify) may still commit afterwards. Don't
        // claim the previous background was preserved — report honestly.
        throw new Error(
          "背景操作超时，控件已恢复。操作可能仍在后台进行，请先查看当前背景状态再重试。",
        );
      }
      throw error;
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  async function refresh() {
    try {
      renderStatus(await request("/__beauticode/ui/status"));
    } catch (error) {
      renderStatus({ ok: false, error: error instanceof Error ? error.message : String(error) });
    }
  }

  function pageControls() {
    return [...page.querySelectorAll(".bc-btn")].filter(
      (el) => el.getAttribute("data-act") !== "sound",
    );
  }

  async function run(task) {
    if (busy) return;
    busy = true;
    page.dataset.busy = "true";
    let afterRun = null;
    for (const button of pageControls()) button.disabled = true;
    showMessage("正在处理，请稍候…");
    try {
      const result = await task();
      if (typeof result?.afterRun === "function") afterRun = result.afterRun;
      if (result?.message) {
        const source =
          result.sourceMode === "local"
            ? "本地引用，未复制主媒体"
            : result.sourceMode === "managed"
              ? "托管副本"
              : "";
        const totalMs = Number(result.importTimings?.applyAndSaveMs ?? result.timings?.totalMs);
        const duration = Number.isFinite(totalMs) ? `${Math.round(totalMs)} ms` : "";
        showMessage([result.message, source, duration].filter(Boolean).join(" · "));
      } else {
        showMessage("");
      }
      await refresh();
    } catch (error) {
      showMessage(error instanceof Error ? error.message : String(error));
    } finally {
      busy = false;
      delete page.dataset.busy;
      for (const button of pageControls()) button.disabled = false;
      syncImportControls();
    }
    if (afterRun) queueMicrotask(afterRun);
  }

  async function pickAndImport() {
    let picked;
    try {
      picked = await request(
        "/__beauticode/ui/pick",
        {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ kind: "media" }),
        },
        // The user controls how long the native dialog stays open. Import and
        // theme switching still use the bounded request timeout above.
        { timeoutMs: 0 },
      );
    } catch (error) {
      if (error?.code !== "native_picker_unavailable") throw error;
      return {
        ok: true,
        afterRun: () => {
          fileInput.dataset.compatibilityUpload = "true";
          fileInput.click();
        },
      };
    }
    if (picked.cancelled) return { ok: true };
    const payload = { selectionId: picked.selectionId };
    try {
      return await postImportSelected(payload);
    } catch (error) {
      if (!needsThemeName(error)) throw error;
      return postImportSelected({ ...payload, themeName: autoThemeName(picked.name) });
    }
  }

  function postImportSelected(payload) {
    return request("/__beauticode/ui/import-selected", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    });
  }

  // A host half that still requires a theme name rejects the nameless import
  // with this exact message. Retrying with a generated name keeps the page
  // usable until the host side is reloaded; once it is, the first call wins and
  // no library entry is created.
  function needsThemeName(error) {
    return error?.status === 400 && /取名/.test(String(error?.message ?? ""));
  }

  function autoThemeName(fileName) {
    const base = String(fileName || "")
      .replace(/\.[^.]+$/, "")
      .trim()
      .slice(0, 80);
    return base || "背景";
  }

  async function pickAndImportLight() {
    let picked;
    try {
      picked = await request(
        "/__beauticode/ui/pick",
        {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ kind: "media" }),
        },
        { timeoutMs: 0 },
      );
    } catch (error) {
      if (error?.code !== "native_picker_unavailable") throw error;
      return {
        ok: true,
        afterRun: () => {
          fileInput.dataset.compatibilityUpload = "true";
          fileInput.dataset.lightVariant = "true";
          fileInput.click();
        },
      };
    }
    if (picked.cancelled) return { ok: true };
    return request("/__beauticode/ui/import-selected", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ selectionId: picked.selectionId, lightOnly: true }),
    });
  }

  // "Fullscreen" here means hiding the browser's own chrome — tab strip, address
  // bar, toolbar — so the page reads as a standalone app instead of a tab. The
  // Fullscreen API is the only thing a page is allowed to call for that, and
  // browsers only honour the request from inside a user gesture, so the call has
  // to stay synchronous in the click handler for exactly the reason the file
  // picker above does. Esc always exits, which is why the button label is only
  // a convenience: we re-read the real state instead of tracking our own.
  const FULLSCREEN_ENTER = ["requestFullscreen", "webkitRequestFullscreen"];
  const FULLSCREEN_EXIT = ["exitFullscreen", "webkitExitFullscreen"];
  function callFullscreen(owner, names) {
    for (const name of names) {
      const fn = owner?.[name];
      if (typeof fn !== "function") continue;
      try {
        return Promise.resolve(fn.call(owner, { navigationUI: "hide" }));
      } catch (error) {
        return Promise.reject(error);
      }
    }
    return null;
  }
  function fullscreenElement() {
    return document.fullscreenElement || document.webkitFullscreenElement || null;
  }
  function renderFullscreen() {
    const supported = FULLSCREEN_ENTER.some(
      (name) => typeof document.documentElement?.[name] === "function",
    );
    // Nothing to offer on a browser without the API, so drop the row rather
    // than leave a button that would do nothing.
    fullscreenRow.hidden = !supported;
    if (!supported) return;
    const on = fullscreenElement() != null;
    fullscreenBtn.textContent = on ? "退出全屏" : "进入全屏";
    fullscreenBtn.classList.toggle("on", on);
    fullscreenBtn.setAttribute("aria-pressed", on ? "true" : "false");
  }
  function toggleFullscreen() {
    const on = fullscreenElement() != null;
    const pending = callFullscreen(
      on ? document : document.documentElement,
      on ? FULLSCREEN_EXIT : FULLSCREEN_ENTER,
    );
    if (!pending) {
      showMessage("当前浏览器不支持全屏显示。");
      return;
    }
    pending.then(renderFullscreen, (error) => {
      showMessage(error instanceof Error ? error.message : String(error));
    });
  }

  navButton.addEventListener("click", (event) => {
    event.stopPropagation();
    if (!pageActive) setPageActive(true);
  });
  // Safari (and WebKit generally) only opens a file picker when input.click()
  // runs synchronously inside the user-gesture handler, and refuses to open one
  // for an input hidden with display:none. On platforms that allow a managed
  // upload, open the picker right here rather than asking /ui/pick first: that
  // round trip pushed the click past the gesture, so the picker never appeared.
  function startImport() {
    if (!importPolicyReady) {
      showMessage("正在确认导入方式，请稍候再试。");
      return;
    }
    if (!managedUploadAllowed) {
      void run(() => pickAndImport());
      return;
    }
    fileInput.dataset.compatibilityUpload = "true";
    fileInput.click();
  }
  mediaBtn.addEventListener("click", () => {
    startImport();
  });
  // The light variant is a plain image slot: no theme is saved, so it never
  // asks for a theme name and never becomes a separate entry in the list.
  function startLightImport() {
    if (!importPolicyReady) {
      showMessage("正在确认导入方式，请稍候再试。");
      return;
    }
    if (!managedUploadAllowed) {
      void run(() => pickAndImportLight());
      return;
    }
    fileInput.dataset.compatibilityUpload = "true";
    fileInput.dataset.lightVariant = "true";
    fileInput.click();
  }
  lightMediaBtn.addEventListener("click", () => {
    startLightImport();
  });
  clearBtn.addEventListener("click", () => {
    void run(() => request("/__beauticode/ui/primary/remove", { method: "POST" }));
  });
  lightClearBtn.addEventListener("click", () => {
    void run(() => request("/__beauticode/ui/light/remove", { method: "POST" }));
  });
  syncImportControls();
  page.querySelector('[data-act="clear"]').addEventListener("click", () => {
    void run(async () => {
      return request("/__beauticode/ui/clear", { method: "POST" });
    });
  });
  soundBtn.addEventListener("click", () => {
    void (async () => {
      try {
        const result = await request("/__beauticode/ui/mode", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ muted: !muted }),
        });
        muted = result?.muted !== false;
        soundBtn.classList.toggle("on", !muted);
        soundBtn.textContent = muted ? "已关" : "已开";
        soundBtn.setAttribute("aria-pressed", muted ? "false" : "true");
        if (result?.blocked === true && result?.message) showMessage(result.message);
      } catch (error) {
        showMessage(error instanceof Error ? error.message : String(error));
      }
    })();
  });
  readabilityBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    const enabled = globalThis.BeauticodeReadableSurfaces?.get?.() !== false;
    globalThis.BeauticodeReadableSurfaces?.set?.(!enabled);
    renderReadability();
  });
  globalThis.addEventListener?.("beauticode-readability-change", renderReadability);
  renderReadability();
  dimSlider.addEventListener("input", () => {
    const n = Number(dimSlider.value);
    if (!Number.isFinite(n)) return;
    globalThis.BeauticodeBackgroundDim?.set?.(n / 100);
    renderDim();
  });
  dimReset.addEventListener("click", (event) => {
    event.stopPropagation();
    // Write the value the row means by "default" instead of dropping back to a
    // separate auto state the slider cannot show.
    globalThis.BeauticodeBackgroundDim?.set?.(AUTO_DIM_PERCENT / 100);
    renderDim();
  });
  blurSlider.addEventListener("input", (event) => {
    event.stopPropagation();
    const n = Number(blurSlider.value);
    if (!Number.isFinite(n)) return;
    globalThis.BeauticodeBackgroundBlur?.set?.(n);
    renderBlur();
  });
  blurReset.addEventListener("click", (event) => {
    event.stopPropagation();
    globalThis.BeauticodeBackgroundBlur?.set?.(0);
    renderBlur();
  });
  renderDim();
  fullscreenBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    toggleFullscreen();
  });
  // Esc leaves fullscreen without going through our button, so the label is
  // driven by the browser's state rather than by what we last asked for.
  document.addEventListener("fullscreenchange", renderFullscreen);
  document.addEventListener("webkitfullscreenchange", renderFullscreen);
  renderFullscreen();
  fileInput.addEventListener("change", () => {
    const file = fileInput.files?.[0];
    const lightVariant = fileInput.dataset.lightVariant === "true";
    fileInput.value = "";
    delete fileInput.dataset.compatibilityUpload;
    delete fileInput.dataset.lightVariant;
    if (!file) return;
    // The accept list already filters the dialog; this catches a file picked
    // through "All files" so an unsupported type never reaches the backend.
    if (!/\.(jpe?g|png|webp|avif|mp4|mov)$/i.test(file.name)) {
      showMessage("只支持图片和视频（jpg / jpeg / png / webp / avif / mp4 / mov）。");
      return;
    }
    void run(async () => {
      if (lightVariant) {
        return request("/__beauticode/ui/import", {
          method: "POST",
          headers: {
            "x-beauticode-filename": encodeURIComponent(file.name),
            "x-beauticode-light": "1",
          },
          body: file,
        });
      }
      const upload = (extraHeaders = {}) =>
        request("/__beauticode/ui/import", {
          method: "POST",
          headers: {
            "x-beauticode-filename": encodeURIComponent(file.name),
            ...extraHeaders,
          },
          body: file,
        });
      try {
        return await upload();
      } catch (error) {
        if (!needsThemeName(error)) throw error;
        return upload({
          "x-beauticode-theme-name": encodeURIComponent(autoThemeName(file.name)),
        });
      }
    });
  });

  let syncQueued = false;
  function scheduleSync() {
    if (syncQueued) return;
    syncQueued = true;
    queueMicrotask(() => {
      syncQueued = false;
      sync();
    });
  }
  new MutationObserver(scheduleSync).observe(document.documentElement, { childList: true, subtree: true });
  // Drift safety net: one query per second, no layout reads.
  setInterval(sync, 1000);
  sync();
})();
