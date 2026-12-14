# Notices

This DeepSeek Harness plugin ports the Claude Moe chat background to the
DeepSeek Harness Web GUI. It is not affiliated with Anthropic or with the
upstream project.

## Upstream project

- Source: https://github.com/Inanis404/claude-moe-theme
- Files used: `runtime/chat-background.mp4` (embedded in `client.js` as a
  base64 media blob) and `runtime/chat-background.jpg` (served as the poster
  image under `lib/assets/`).
- Startup splash files: `runtime/splash/splash.html`,
  `runtime/splash/assets/claude-closed.js`,
  `runtime/splash/assets/eyes-frames.js`,
  `runtime/splash/assets/sound.js`,
  `runtime/splash/assets/video/awake-playback.mp4`, and
  `runtime/splash/LICENSE`, served from `splash/`.
- The upstream code is MIT-licensed. Copyright (c) 2026 Claude Atelier
  contributors.
- The upstream NOTICE states that its supplied icon and character
  illustrations/videos are retained as media assets; the upstream code license
  excludes character images, videos and icons, and the repository does not
  grant additional media rights. Those media assets are used here with their
  original rights and attribution preserved. This plugin does not grant
  additional media rights.

## Upstream NOTICE (verbatim)

> Third-party notices
>
> The WSL launcher is derived from the `claude-moe-theme` project. Its MIT copyright notice is retained in `LICENSE`.
>
> The line-art reveal and synthesized introduction sound are derived from `claude-desktop-splash`, upstream revision `f586862c52681f63f0bfbad47f851318a096c779`. Copyright 2026 Firefade0329; its MIT license is retained in `runtime/splash/LICENSE`.
>
> The supplied icon and character illustrations/videos are retained as media assets. The upstream code license excludes character images, videos and icons. This repository does not grant additional media rights. Existing attribution, AI-generation provenance and other source metadata are retained. The original 4K60 videos are stored under `assets/original-videos`; reduced-resolution playback copies are generated with FFmpeg. Older reference material is stored under `assets/archive`.
>
> Claude Desktop binaries are not distributed with this source project. Installation obtains the supported official package separately, preserves its system installation, and verifies the copied application files except for the local bootstrap entry in package.json. Claude names and marks belong to Anthropic. This customization is unofficial.
>
> Firefox, Fcitx, Noto, Electron, QEMU, FFmpeg and other dependencies retain their respective upstream licenses. No bundled source archive contains an account profile, access credential or historical Git author identity.

## Startup splash

The startup splash under `splash/` is taken from the upstream project's
`runtime/splash/`. The upstream NOTICE says the line-art reveal and synthesized
introduction sound are derived from `claude-desktop-splash`, upstream revision
`f586862c52681f63f0bfbad47f851318a096c779`, Copyright 2026 Firefade0329. That
code is MIT-licensed; its license is retained verbatim at `splash/LICENSE`.
The character illustrations, eye-opening video, and icons remain media assets
with their original rights; the MIT code license does not grant additional
media rights. This plugin plays the splash muted and only uses it as a local
startup animation.

## User-supplied media

The chibi character image used for the sidebar brand mark and the new-session
hero mark (`lib/assets/claude-chibi-5442182b1d64.webp`) was supplied by the
user for this local deployment. It is not part of the upstream project and
remains subject to its original rights. The "Claude" label is a local display
customization; Claude names and marks belong to Anthropic.

## Claude logo

The orange Claude logo used by the desktop update indicator is from
[Simple Icons](https://simpleicons.org/?q=claude) (CC0 1.0):
https://cdn.simpleicons.org/claude/D97757 . Claude and the Claude logo are
trademarks of Anthropic. The mark is used here only for local display
customization.

## Local font

The brand label uses the locally installed "SAO UI" font by family name. The
font file is not bundled with or redistributed by this plugin and retains its
own license.

## Other software

The plugin uses only the React module supplied by the DeepSeek Harness Web
client. React is MIT-licensed; its license is provided by the DeepSeek Harness
installation.
