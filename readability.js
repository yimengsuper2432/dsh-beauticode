(() => {
  "use strict";
  if (globalThis.BeauticodeReadableSurfaces) return;

  const STORAGE_KEY = "beauticode-readable-surfaces";
  const root = document.documentElement;
  // Only an explicit opt-out disables protection. Missing/corrupt preferences
  // and unavailable storage must not make text behind a panel visible again.
  function readPreference() {
    try {
      return globalThis.localStorage?.getItem(STORAGE_KEY) !== "false";
    } catch {
      return true;
    }
  }

  let enabled = readPreference();
  function applyPreference() {
    root.dataset.bcReadableSurfaces = String(enabled);
    globalThis.dispatchEvent?.(new CustomEvent("beauticode-readability-change"));
  }

  const style = document.createElement("style");
  style.dataset.beauticodeReadability = "true";
  style.textContent = `
/* Frosted panes. The fill stays a single translucent layer so the wallpaper is
   read through it; the blur (declared once on the shared rule below) is what
   turns it into glass instead of tinted wallpaper. Dark tone keeps a black
   plate, light tone a white one — the pair the gallery skin used before the
   opaque fill replaced it. */
html[data-bc-active="true"] body{
  --bc-readable-fill:color-mix(in srgb,var(--dsw-static-neutral-bluish-800,#232833) 60%,transparent);
  --bc-readable-filter:blur(18px) saturate(140%);
}
html[data-bc-active="true"][data-bc-resolved-tone="light"] body{
  --bc-readable-fill:color-mix(in srgb,var(--dsw-static-neutral-bluish-00,#fff) 62%,transparent);
}
/* DSH settings are body portals; its sticky composer sits over the transcript.
   Protect the actual surface, rather than keying readability to a conversation
   phase or dim preference. Local aliases also beat gallery's body overrides.
   Semantic roles and data-composer-card are shipped DSH contracts, not hashes. */
html[data-bc-active="true"]:not([data-bc-readable-surfaces="false"]) :is(
  [role="dialog"],[role="alertdialog"],[role="menu"],[role="listbox"],
  [role="tooltip"],[data-composer-card],
  /* DSH pending-interaction panels — user questions, plan review and approval —
     are NOT dialogs. Each is a transparent flex frame wrapping an inner card
     that paints var(--dsw-specific-input-major), the very token this bridge
     re-expresses as translucent, so the transcript bled through the question
     card. Target the inner card by the stable data-* key on its frame (the
     class names are CSS-module hashes and must not be relied on): painting the
     frame instead would produce a solid bar across its side padding. */
  [data-question-key] > section,
  [data-plan-review-key] > section,
  [data-approval-key] > div,
  /* The standalone plugin page has separate reading regions. Keep its frame
     transparent so wallpaper remains visible between groups. Empty/offline
     states are direct paragraphs; failures wrap an alert and retry control.
     The group wrapper is deliberately NOT veiled: every row inside it is a
     veiled [data-plugin-item]/[data-plugin-package], so veiling the wrapper as
     well stacked a second plate; in the dark tone that read as opaque grey
     slabs instead of black glass. One veil per reading region only. */
  [data-plugin-panel] > header,
  [data-plugin-panel] [data-plugin-detail],
  [data-plugin-panel] [data-plugin-item-detail],
  [data-plugin-panel] [data-plugin-row-detail],
  [data-plugin-panel] [data-plugin-config],
  [data-plugin-panel] [data-plugin-loading],
  [data-plugin-panel] > p,
  [data-plugin-panel] > div:has(> [role="alert"]),
  [data-plugin-panel] [data-plugin-package],
  [data-plugin-panel] [data-plugin-item]
){
  --dsw-alias-bg-base:var(--bc-readable-fill);
  --dsw-alias-bg-layer-1:var(--bc-readable-fill);
  --dsw-alias-bg-layer-2:var(--bc-readable-fill);
  --dsw-alias-bg-layer-3:var(--bc-readable-fill);
  --dsw-alias-bg-overlay:var(--bc-readable-fill);
  --dsw-specific-input-major:var(--bc-readable-fill);
  --dsw-specific-menu:var(--bc-readable-fill);
  --dsw-alias-tooltip-bg:var(--bc-readable-fill);
  background-color:var(--bc-readable-fill);
  -webkit-backdrop-filter:var(--bc-readable-filter,blur(18px) saturate(140%));
  backdrop-filter:var(--bc-readable-filter,blur(18px) saturate(140%));
}
/* Session hover card: the host paints a hard-coded #2C2C2E on the card element
   itself (--dsw-hovercard-bg), so the body-level token bridge above cannot
   reach it. Its only stable hook is the inline custom property it always
   writes (--dsh-hover-preview-fade); the module hash is the fallback. Preview
   and media variants paint their own light surfaces and are excluded. */
html[data-bc-active="true"] :is([style*="--dsh-hover-preview-fade"],._card_bgejw_9):not([class*="preview"]):not([class*="media"]){
  background-color:color-mix(in srgb,#2c2c2e 62%,transparent) !important;
  -webkit-backdrop-filter:blur(20px) saturate(130%);
  backdrop-filter:blur(20px) saturate(130%);
  border:1px solid color-mix(in srgb,#fff 12%,transparent);
  box-shadow:0 18px 48px rgba(0,0,0,.45),inset 0 1px 0 color-mix(in srgb,#fff 10%,transparent);
}
html[data-bc-resolved-tone="light"][data-bc-active="true"] :is([style*="--dsh-hover-preview-fade"],._card_bgejw_9):not([class*="preview"]):not([class*="media"]){
  background-color:color-mix(in srgb,#fff 72%,transparent) !important;
  border-color:color-mix(in srgb,#1b1b1c 10%,transparent);
  box-shadow:0 18px 48px rgba(17,20,27,.18),inset 0 1px 0 #fff;
}
html[data-bc-resolved-tone="light"][data-bc-active="true"] :is([style*="--dsh-hover-preview-fade"],._card_bgejw_9) :is([class*="hoverTitle"],[class*="copied"],[class*="feedback"]){
  color:var(--dsw-alias-label-primary) !important;
}
html[data-bc-resolved-tone="light"][data-bc-active="true"] :is([style*="--dsh-hover-preview-fade"],._card_bgejw_9) :is([class*="hoverPath"],[class*="hoverTime"],[class*="hoverStatus"]){
  color:var(--dsw-alias-label-secondary) !important;
}
/* Hint bubbles (停止生成 / 发送消息 …): the host bubble paints
   var(--dsw-alias-tooltip-bg) but hard-codes its label to bluish-00, so once the
   token bridge above turned that fill translucent white in the light tone the
   text stayed white-on-white and the keycaps vanished into it. Drive the label
   off the theme's primary label instead, and let the keycap tint follow the
   text, so both tones stay legible by construction (light: white glass + dark
   text, dark: black glass + white text). */
html[data-bc-active="true"]:not([data-bc-readable-surfaces="false"]) [role="tooltip"]{
  color:var(--dsw-alias-label-primary) !important;
  --dsw-alias-tooltip-key-bg:color-mix(in srgb,currentColor 14%,transparent);
}
/* Plugin page "添加插件" split button. The host tints its primary button with
   the brand neutral, which is inverted per tone: near-black fill + white label
   in the light tone, near-white fill + black label in the dark one. On the
   glass page that reads as a slab of the wrong tone in both themes. Retint this
   one pair to the page's own tone — dark glass under a white label, white glass
   under a dark one — and keep a hairline ring for definition. Scoped to the
   split wrapper (a CSS-module hash, the only hook it carries) so every other
   primary button in DSH keeps the host look. */
html[data-bc-active="true"]:not([data-bc-readable-surfaces="false"]) [data-plugin-panel] [class*="addGroup"]{
  --dsw-alias-button-primary-fill:color-mix(in srgb,var(--dsw-static-neutral-bluish-800,#232833) 82%,transparent);
  --dsw-alias-button-primary-hover:color-mix(in srgb,var(--dsw-static-neutral-bluish-750,#43454a) 88%,transparent);
  --dsw-alias-label-primary-foreground:var(--dsw-alias-label-primary);
}
html[data-bc-active="true"][data-bc-resolved-tone="light"]:not([data-bc-readable-surfaces="false"]) [data-plugin-panel] [class*="addGroup"]{
  --dsw-alias-button-primary-fill:color-mix(in srgb,var(--dsw-static-neutral-bluish-00,#fff) 88%,transparent);
  --dsw-alias-button-primary-hover:var(--dsw-static-neutral-bluish-00,#fff);
}
html[data-bc-active="true"]:not([data-bc-readable-surfaces="false"]) [data-plugin-panel] [class*="addGroup"] > button{
  box-shadow:inset 0 0 0 .5px color-mix(in srgb,currentColor 20%,transparent);
}/* Keep host geometry and radii: groups have no padding, so adding a radius
   would expose wallpaper behind the first letter of their heading. */
html[data-bc-active="true"]:not([data-bc-readable-surfaces="false"]) [data-plugin-panel]{
  --dsw-alias-label-tertiary:var(--dsw-alias-label-secondary);
  --dsw-alias-label-caption:var(--dsw-alias-label-secondary);
}
/* Preserve the host's translucent hover feedback over an opaque base. Using
   an image layer leaves the reading plate opaque even in gallery/video mode. */
html[data-bc-active="true"]:not([data-bc-readable-surfaces="false"]) [data-plugin-panel] :is([data-plugin-package],[data-plugin-item]):hover{
  background-image:linear-gradient(var(--dsw-alias-interactive-bg-hover),var(--dsw-alias-interactive-bg-hover));
}
/* Memory System seat: on Windows the shell frame already pads for the title bar
   ([data-windows-titlebar] .frame sets padding-top and exports
   --dsh-frame-top-clearance), so dsh-mnemon repeating that padding in its own
   seat pushed the whole page down and left an empty wallpaper strip above it;
   macOS is the platform that actually needs the clearance. The drag band is
   zeroed on Windows too, otherwise its full-height absolute overlay sits on the
   "返回会话" row and eats the clicks. These live here, not in the plugin bundle,
   so a dsh-mnemon update cannot silently bring the strip back. */
[data-dsh-mnemon-main-seat]{padding-block-start:0 !important}
[data-platform=darwin] [data-dsh-mnemon-main-seat]{padding-block-start:var(--dsh-frame-top-clearance,0px) !important}
[data-dsh-mnemon-main-seat] > [data-window-drag]{height:0 !important}
[data-platform=darwin] [data-dsh-mnemon-main-seat] > [data-window-drag]{height:var(--dsh-frame-top-clearance,0px) !important}
`;
  document.head.append(style);
  applyPreference();

  globalThis.BeauticodeReadableSurfaces = {
    get: () => enabled,
    set(value) {
      if (typeof value !== "boolean") return enabled;
      enabled = value;
      try {
        globalThis.localStorage?.setItem(STORAGE_KEY, String(enabled));
      } catch {
        // Storage can be denied; the current page still honors the selection.
      }
      applyPreference();
      return enabled;
    },
  };
  globalThis.addEventListener?.("storage", (event) => {
    if (event.key !== STORAGE_KEY && event.key !== null) return;
    enabled = readPreference();
    applyPreference();
  });
})();
