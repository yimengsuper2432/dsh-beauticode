# dsh-beauticode

DeepSeek Harness background plugin: image/video wallpaper, separate dark and light wallpapers, with frosted glass, shadow and full-screen support.

## Upstream

This project is based on the DeepSeek Harness integration of [starsstreaming/beautiCode](https://github.com/starsstreaming/beautiCode), modified locally. It retains the upstream MIT license and copyright notices.

Key local changes:
- Separate backgrounds for dark and light modes, removable by tone.
- Streamlined settings panel.
- Fixed video thumbnail flicker.
- Tone switching reuses the decoder.

## Install

For the Web profile:

```sh
npx dsh-beauticode
npx @deepseek-ai/dsh web
```

Or install via the DSH plugin manager:

```sh
npx @deepseek-ai/dsh plugin --profile web add dsh-beauticode
npx @deepseek-ai/dsh web
```

## Desktop

Close the Desktop app completely, then install \`dsh-beauticode\` from the plugin page. After reopening Desktop, use **Settings → Background**.

## Notes

- DSH Web must bind to the local loopback.
- Control endpoints require a random token.
- Media URLs are restricted to token-bearing loopback HTTP addresses.
