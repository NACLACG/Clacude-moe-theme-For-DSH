window.__ModuleLoader__.load({
  id: '@local/claude-moe-theme',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const PACKAGE = '@local/claude-moe-theme'
    const NS = 'claude-moe'
    const SECTION_ID = 'claude-moe-theme'
    const PROFILE_ROUTE = '/api/claude-moe-theme/profile'
    const NAME_LIMIT = 32
    const AVATAR_LIMIT = 2 * 1024 * 1024
    const MAX_FILE_BYTES = 8 * 1024 * 1024
    const AVATAR_SIZE = 256
    const DEFAULT_CHINESE_FONT = 'Source Han Sans SC'
    const DEFAULT_ENGLISH_FONT = 'SAO UI'
    const FONT_NAME_LIMIT = 80
    const CHINESE_PREVIEW_TEXT = '克劳德大小姐'
    const ENGLISH_PREVIEW_TEXT = 'Claude'
    const CHINESE_FONT_OPTIONS = [
      { value: 'Source Han Sans SC', label: '思源黑体（Source Han Sans SC）' },
      { value: 'Noto Sans SC', label: 'Noto Sans SC' },
      { value: 'Microsoft YaHei', label: '微软雅黑（Microsoft YaHei）' },
      { value: 'DengXian', label: '等线（DengXian）' },
      { value: 'SimHei', label: '黑体（SimHei）' },
      { value: 'SimSun', label: '宋体（SimSun）' },
      { value: 'KaiTi', label: '楷体（KaiTi）' },
      { value: 'FangSong', label: '仿宋（FangSong）' },
      { value: 'PingFang SC', label: '苹方（PingFang SC，macOS）' },
    ]
    const ENGLISH_FONT_OPTIONS = [
      { value: 'SAO UI', label: 'SAO UI' },
      { value: 'Segoe UI', label: 'Segoe UI' },
      { value: 'Arial', label: 'Arial' },
      { value: 'Calibri', label: 'Calibri' },
      { value: 'Cambria', label: 'Cambria' },
      { value: 'Georgia', label: 'Georgia' },
      { value: 'Verdana', label: 'Verdana' },
      { value: 'Tahoma', label: 'Tahoma' },
      { value: 'Trebuchet MS', label: 'Trebuchet MS' },
      { value: 'Times New Roman', label: 'Times New Roman' },
      { value: 'Consolas', label: 'Consolas' },
      { value: 'Cascadia Code', label: 'Cascadia Code' },
      { value: 'Comic Sans MS', label: 'Comic Sans MS' },
      { value: 'Helvetica', label: 'Helvetica（macOS）' },
    ]
    const VIDEO_BASE64 = '__VIDEO_BASE64__'
    const POSTER_REFERENCE = 'plugins/@local/claude-moe-theme/assets/__POSTER_ASSET__'
    const BRAND_REFERENCE = 'plugins/@local/claude-moe-theme/assets/__BRAND_ASSET__'
    const CLAUDE_LOGO_REFERENCE = 'plugins/@local/claude-moe-theme/assets/__CLAUDE_LOGO_ASSET__'

    let posterUrl = null
    let brandImageUrl = null
    let claudeLogoUrl = null
    try {
      posterUrl = typeof require.asset === 'function' ? require.asset(POSTER_REFERENCE) : POSTER_REFERENCE
    } catch {}
    try {
      brandImageUrl = typeof require.asset === 'function' ? require.asset(BRAND_REFERENCE) : BRAND_REFERENCE
    } catch {}
    try {
      claudeLogoUrl = typeof require.asset === 'function' ? require.asset(CLAUDE_LOGO_REFERENCE) : CLAUDE_LOGO_REFERENCE
    } catch {}

    const FALLBACK_AVATAR = 'data:image/svg+xml,' + encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">'
      + '<circle cx="32" cy="32" r="32" fill="#fff2e2"/>'
      + '<g fill="#e58a45">'
      + '<ellipse cx="32" cy="17" rx="7" ry="12"/>'
      + '<ellipse cx="32" cy="17" rx="7" ry="12" transform="rotate(72 32 32)"/>'
      + '<ellipse cx="32" cy="17" rx="7" ry="12" transform="rotate(144 32 32)"/>'
      + '<ellipse cx="32" cy="17" rx="7" ry="12" transform="rotate(216 32 32)"/>'
      + '<ellipse cx="32" cy="17" rx="7" ry="12" transform="rotate(288 32 32)"/>'
      + '</g>'
      + '<circle cx="32" cy="32" r="9" fill="#7a4a2c"/>'
      + '<circle cx="29.5" cy="29.5" r="2.4" fill="#f8d8ba"/>'
      + '</svg>',
    )

    const en = {
      'section.title': 'Claude Moe',
      'section.description': 'Chat wallpaper, fonts and local profile',
      'profile.title': 'Profile',
      'profile.description': 'Shown in the sidebar account menu. Stored on this device by DSH.',
      'profile.loading': 'Loading profile…',
      'profile.loadError': 'Could not load the profile from this DSH profile. Check the local storage and retry.',
      'profile.retry': 'Retry',
      'name.label': 'Display name',
      'name.placeholder': 'Your name',
      'name.help': 'Up to 32 characters. Leave empty to use the default name.',
      'name.save': 'Save',
      'name.saving': 'Saving…',
      'name.saved': 'Display name saved.',
      'name.errorStorage': 'DSH could not save the display name. Local storage may be full or unavailable.',
      'avatar.label': 'Avatar image',
      'avatar.choose': 'Choose image',
      'avatar.remove': 'Remove avatar',
      'avatar.removing': 'Removing…',
      'avatar.help': 'PNG, JPG, WebP or GIF (first frame only), up to 8 MB. The image is cropped to a square and saved to this DSH profile.',
      'avatar.processing': 'Processing image…',
      'avatar.saved': 'Avatar updated.',
      'avatar.removed': 'Avatar removed.',
      'avatar.previewTitle': 'Current avatar',
      'avatar.errorType': 'Please choose a PNG, JPG, WebP or GIF image.',
      'avatar.errorSize': 'The image must be 8 MB or smaller.',
      'avatar.errorRead': 'The image could not be read.',
      'avatar.errorLarge': 'The processed image is too large to store.',
      'avatar.errorStorage': 'DSH could not save the avatar. Local storage may be full or unavailable.',
      'fonts.title': 'Fonts',
      'fonts.description': 'Choose the fonts used for Chinese and English text. Changes are saved to this DSH profile.',
      'fonts.chinese': 'Chinese font',
      'fonts.english': 'English font',
      'fonts.chinesePreview': 'Chinese preview',
      'fonts.englishPreview': 'English preview',
      'fonts.help': 'Fonts not installed on this device fall back to the next available font.',
      'fonts.saving': 'Saving fonts…',
      'fonts.saved': 'Fonts saved.',
      'fonts.errorStorage': 'DSH could not save the font settings. Local storage may be full or unavailable.',
      'profile.defaultName': 'Moe user',
      'note.local': 'The background video comes from Inanis404/claude-moe-theme. It plays behind the conversation and pauses when the page is hidden or reduced motion is requested. The profile is stored locally by DSH and is not sent to the model.',
    }

    const zh = {
      'section.title': 'Claude Moe',
      'section.description': '聊天背景、字体与本机个人资料',
      'profile.title': '个人资料',
      'profile.description': '显示在侧栏账户菜单中，保存在这台设备的 DSH 配置里。',
      'profile.loading': '正在读取个人资料…',
      'profile.loadError': '无法从当前 DSH profile 读取个人资料。请检查本机存储后重试。',
      'profile.retry': '重试',
      'name.label': '显示用户名',
      'name.placeholder': '输入显示用户名',
      'name.help': '最多 32 个字符。留空则使用默认名称。',
      'name.save': '保存',
      'name.saving': '保存中…',
      'name.saved': '用户名已保存。',
      'name.errorStorage': 'DSH 无法保存用户名，本机存储可能已满或不可用。',
      'avatar.label': '头像图片',
      'avatar.choose': '选择图片',
      'avatar.remove': '移除头像',
      'avatar.removing': '移除中…',
      'avatar.help': '支持 PNG、JPG、WebP、GIF（仅第一帧），最大 8 MB。图片会裁成正方形并保存到本机 DSH 配置。',
      'avatar.processing': '正在处理图片…',
      'avatar.saved': '头像已更新。',
      'avatar.removed': '已移除头像。',
      'avatar.previewTitle': '当前头像',
      'avatar.errorType': '请选择 PNG、JPG、WebP 或 GIF 图片。',
      'avatar.errorSize': '图片不能超过 8 MB。',
      'avatar.errorRead': '无法读取这张图片。',
      'avatar.errorLarge': '处理后的图片仍然过大，无法保存。',
      'avatar.errorStorage': 'DSH 无法保存头像，本机存储可能已满或不可用。',
      'fonts.title': '字体',
      'fonts.description': '选择中文和英文文字使用的字体。修改会保存到本机 DSH 配置。',
      'fonts.chinese': '中文字体',
      'fonts.english': '英文字体',
      'fonts.chinesePreview': '中文预览',
      'fonts.englishPreview': '英文预览',
      'fonts.help': '所选字体未安装时，会回退到下一种可用字体。',
      'fonts.saving': '正在保存字体…',
      'fonts.saved': '字体设置已保存。',
      'fonts.errorStorage': 'DSH 无法保存字体设置，本机存储可能已满或不可用。',
      'profile.defaultName': 'Moe 用户',
      'note.local': '背景视频来自 Inanis404/claude-moe-theme，在聊天内容区后方播放；页面隐藏或系统开启“减少动态效果”时暂停。个人资料保存在本机 DSH 存储中，不会发送给模型。',
    }

    const CSS = `
/* Theme typography: the Claude Moe settings page stores one family for Latin
   text and one for CJK text. English is listed first so CJK glyphs fall
   through to the Chinese family. Both are local fonts and are not bundled. */
body {
  --cm-font-family: var(--cm-english-font, 'SAO UI'), var(--cm-chinese-font, 'Source Han Sans SC'), 'Source Han Sans SC', 'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', '微软雅黑', sans-serif;
  --dsh-font-family-text: var(--cm-font-family) !important;
  --dsw-font-family: var(--cm-font-family) !important;
  --dsw-font-family-brand: var(--cm-font-family) !important;
  font-family: var(--cm-font-family) !important;
}
.cm-frame {
  position: relative;
  isolation: isolate;
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
}
.cm-backdrop {
  position: absolute;
  z-index: -1;
  inset: 0;
  overflow: hidden;
  border-radius: inherit;
  background-color: var(--dsw-alias-bg-base);
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
  pointer-events: none;
}
.cm-video {
  position: absolute;
  z-index: 0;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  pointer-events: none;
}
.cm-wash {
  position: absolute;
  z-index: 1;
  inset: 0;
  background: var(--dsw-alias-bg-base);
  opacity: 0.7;
  pointer-events: none;
}
body[data-ds-dark-theme] .cm-wash { opacity: 0.74; }
@media (prefers-reduced-motion: reduce) {
  .cm-video { display: none; }
}
.cm-avatarImage,
.cm-avatarSvg {
  display: block;
  width: 100%;
  height: 100%;
}
.cm-avatarImage { object-fit: cover; }
html[data-cm-profile='ready'] [data-slot='settings.launcher'] button[aria-haspopup='menu'] {
  height: 52px;
}
html[data-cm-profile='ready'] [data-slot='settings.launcher'] button[aria-haspopup='menu'][data-collapsed='true'] {
  width: 44px;
  height: 44px;
}
html[data-cm-profile='ready'] [data-slot='settings.launcher'] button[aria-haspopup='menu'] > * {
  display: none !important;
}
html[data-cm-profile='ready'] [data-slot='settings.launcher'] button[aria-haspopup='menu']::before {
  content: '';
  display: block;
  flex: none;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  corner-shape: round;
  background-color: var(--dsw-alias-bg-skeleton);
  background-image: var(--cm-avatar-url);
  background-position: center;
  background-size: cover;
}
html[data-cm-profile='ready'] [data-slot='settings.launcher'] button[aria-haspopup='menu']::after {
  content: var(--cm-display-name);
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
html[data-cm-profile='ready'] [data-slot='settings.launcher'] button[aria-haspopup='menu'][data-collapsed='true']::after {
  display: none;
}
div:has(> [data-slot='settings.launcher']) button[aria-disabled] {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 15px;
  height: 15px;
  min-width: 15px;
  padding: 0;
  border: 0;
  border-radius: 0;
  background: transparent;
  color: transparent;
  cursor: pointer;
}
div:has(> [data-slot='settings.launcher']) button[aria-disabled] > * {
  display: none !important;
}
div:has(> [data-slot='settings.launcher']) button[aria-disabled]::before {
  content: '';
  display: block;
  width: 15px;
  height: 15px;
  background-image: url("${claudeLogoUrl}");
  background-position: center;
  background-repeat: no-repeat;
  background-size: contain;
}
div:has(> [data-slot='settings.launcher']) button[aria-disabled][aria-disabled='true'] {
  cursor: default;
  opacity: 0.55;
}
div[data-window-drag]:has(span:has(> span > [data-slot='sidebar.brand.mark'])) {
  height: 72px !important;
  padding-top: 8px !important;
  padding-bottom: 8px !important;
}
span:has(> span > [data-slot='sidebar.brand.mark']) {
  height: 40px !important;
  transform: none !important;
}
[data-sidebar-toggle] .cm-brand-mark {
  width: 24px;
  height: 24px;
}
.cm-brand-mark {
  display: block;
  flex: none;
  box-sizing: border-box;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: 6px;
  object-fit: cover;
  background: var(--dsw-alias-bg-skeleton);
}
.cm-brand-name {
  color: #F68351;
  font-family: var(--cm-font-family);
  font-weight: 400;
  white-space: nowrap;
}
.cm-hero-mark {
  display: block;
  box-sizing: border-box;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: 8px;
  object-fit: cover;
  background: var(--dsw-alias-bg-skeleton);
}
/* Claude Code desktop-style running indicator: a coral Claude asterisk that
   breathes, followed by a compact model / 工作中 / duration label mirrored
   from DSH's running state. The original DSH label stays in the DOM for its
   accessibility status, but is not painted. */
[data-chat-running] > :last-child > * {
  display: none !important;
}
[data-chat-running] > :last-child::before {
  content: '';
  display: block;
  flex: none;
  width: 16px;
  height: 16px;
  background-image: url("${claudeLogoUrl}");
  background-position: center;
  background-repeat: no-repeat;
  background-size: contain;
  transform-origin: center;
  animation: cm-claude-code-thinking 1.5s ease-in-out infinite;
}
[data-chat-running] > :last-child::after {
  content: var(--cm-running-label, "工作中");
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--dsw-alias-label-primary);
  font-variant-numeric: tabular-nums;
}
@keyframes cm-claude-code-thinking {
  0%, 100% { opacity: 0.38; transform: scale(0.92); }
  50% { opacity: 1; transform: scale(1.05); }
}
@media (prefers-reduced-motion: reduce) {
  [data-chat-running] > :last-child::before {
    animation: none;
    opacity: 1;
    transform: none;
  }
}
.cm-settings {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 8px 0;
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
  line-height: 22px;
}
.cm-settingsHeader {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.cm-settingsTitle {
  margin: 0;
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
}
.cm-settingsDescription {
  margin: 0;
  color: var(--dsw-alias-label-tertiary);
}
.cm-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 12px 16px;
  border: 0.5px solid var(--dsw-alias-settings-card-stroke);
  border-radius: var(--dsw-radius-xl);
  background: var(--dsw-alias-settings-card-fill);
}
.cm-cardTitle {
  margin: 0;
  font-size: 14px;
  font-weight: 500;
  line-height: 22px;
}
.cm-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}
.cm-label {
  font-weight: 500;
}
.cm-help {
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 18px;
}
.cm-input {
  box-sizing: border-box;
  flex: 1 1 220px;
  min-width: 0;
  height: 36px;
  padding: 0 12px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-specific-input-major);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 14px;
  line-height: 22px;
}
.cm-input::placeholder { color: var(--dsw-alias-label-tertiary); }
.cm-nameRow,
.cm-avatarRow,
.cm-avatarActions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  min-width: 0;
}
.cm-input:focus-visible,
.cm-select:focus-visible,
.cm-button:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 2px;
}
.cm-button {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  min-height: 32px;
  padding: 0 12px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-md);
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 13px;
  line-height: 20px;
  white-space: nowrap;
  cursor: pointer;
}
.cm-button:disabled {
  cursor: default;
  opacity: 0.5;
}
.cm-buttonPrimary {
  border-color: transparent;
  background: var(--dsw-alias-button-info-fill);
  color: var(--dsw-alias-label-on-color);
}
@media (hover: hover) {
  .cm-button:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover); }
  .cm-buttonPrimary:hover:not(:disabled) { background: var(--dsw-alias-button-info-hover); }
}
.cm-avatarPreview {
  display: block;
  flex: none;
  width: 64px;
  height: 64px;
  overflow: hidden;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: 50%;
  corner-shape: round;
  background: var(--dsw-alias-bg-skeleton);
}
.cm-fileInput { display: none; }
.cm-fontGrid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  min-width: 0;
}
@media (max-width: 640px) {
  .cm-fontGrid { grid-template-columns: 1fr; }
}
.cm-fontColumn {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}
.cm-select {
  box-sizing: border-box;
  width: 100%;
  height: 36px;
  padding: 0 10px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-specific-input-major);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 14px;
  line-height: 22px;
}
.cm-select:disabled {
  cursor: default;
  opacity: 0.55;
}
.cm-fontPreviewBox {
  display: flex;
  flex-direction: column;
  gap: 4px;
  box-sizing: border-box;
  min-width: 0;
  min-height: 88px;
  padding: 10px 14px 12px;
  overflow: hidden;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-lg);
  background: var(--dsw-specific-input-major);
}
.cm-fontPreviewCaption {
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 18px;
}
.cm-fontPreview {
  display: block;
  min-width: 0;
  min-height: 48px;
  overflow: hidden;
  color: var(--dsw-alias-label-primary);
  line-height: 48px;
  text-align: center;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.cm-fontPreviewZh { font-size: 26px; }
.cm-fontPreviewEn { font-size: 28px; }
.cm-divider { border-top: 0.5px solid var(--dsw-alias-border-l2); }
.cm-status { font-size: 12px; line-height: 18px; }
.cm-status[data-tone='ok'] { color: var(--dsw-alias-state-success-primary); }
.cm-status[data-tone='error'] { color: var(--dsw-alias-state-error-primary); }
.cm-note {
  margin: 0;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 18px;
}
`

    const THEME_TOKENS = {
      '--dsw-alias-bg-base': { light: 'rgb(250, 248, 244)', dark: 'rgb(28, 25, 23)' },
      '--dsw-specific-sidebar-fill': { light: 'rgb(247, 241, 234)', dark: 'rgb(35, 31, 28)' },
      '--dsw-alias-bg-layer-1': { light: 'rgb(255, 252, 248)', dark: 'rgb(38, 34, 31)' },
      '--dsw-alias-bg-layer-2': { light: 'rgb(255, 250, 244)', dark: 'rgb(45, 40, 36)' },
      '--dsw-alias-bg-layer-3': { light: 'rgb(253, 246, 238)', dark: 'rgb(52, 46, 41)' },
      '--dsw-alias-label-primary': { light: 'rgb(55, 40, 32)', dark: 'rgb(250, 240, 228)' },
      '--dsw-alias-label-secondary': { light: 'rgb(108, 83, 66)', dark: 'rgb(214, 190, 170)' },
      '--dsw-alias-label-tertiary': { light: 'rgb(140, 111, 92)', dark: 'rgb(166, 142, 122)' },
      '--dsw-alias-border-l1': { light: 'rgba(112, 74, 43, 0.08)', dark: 'rgba(255, 224, 196, 0.08)' },
      '--dsw-alias-border-l2': { light: 'rgba(112, 74, 43, 0.14)', dark: 'rgba(255, 224, 196, 0.14)' },
      '--dsw-alias-border-l3': { light: 'rgba(112, 74, 43, 0.20)', dark: 'rgba(255, 224, 196, 0.20)' },
      '--dsw-alias-border-l4': { light: 'rgba(112, 74, 43, 0.28)', dark: 'rgba(255, 224, 196, 0.28)' },
      '--dsw-alias-state-business-primary': { light: 'rgb(178, 84, 38)', dark: 'rgb(242, 166, 108)' },
      '--dsw-alias-state-business-tertiary': { light: 'rgb(250, 232, 218)', dark: 'rgb(74, 55, 44)' },
      '--dsw-alias-link': { light: 'rgb(166, 75, 34)', dark: 'rgb(245, 176, 118)' },
      '--dsw-alias-brand-primary-new-colorprimary-new-color': { light: 'rgb(178, 84, 38)', dark: 'rgb(242, 166, 108)' },
      '--dsw-alias-button-info-fill': { light: 'rgb(178, 84, 38)', dark: 'rgb(185, 87, 40)' },
      '--dsw-alias-button-info-hover': { light: 'rgb(150, 68, 29)', dark: 'rgb(204, 102, 48)' },
      '--dsw-alias-interactive-bg-hover': { light: 'rgba(178, 84, 38, 0.08)', dark: 'rgba(242, 166, 108, 0.12)' },
      '--dsw-alias-interactive-bg-hover-solid': { light: 'rgb(244, 234, 223)', dark: 'rgb(55, 48, 43)' },
      '--dsw-alias-interactive-bg-active': { light: 'rgba(178, 84, 38, 0.14)', dark: 'rgba(242, 166, 108, 0.18)' },
      '--dsw-specific-bubble': { light: 'rgb(255, 241, 226)', dark: 'rgb(60, 49, 42)' },
      '--dsw-specific-bubble-highlight': { light: 'rgb(247, 213, 180)', dark: 'rgb(82, 64, 52)' },
      '--dsw-specific-sidebar-nav-item-active': { light: 'rgb(242, 230, 218)', dark: 'rgb(58, 50, 44)' },
      '--dsw-specific-sidebar-nav-item-active-accent': { light: 'rgb(250, 232, 218)', dark: 'rgb(74, 55, 44)' },
      '--dsw-specific-input-major': { light: 'rgb(255, 252, 248)', dark: 'rgb(38, 33, 29)' },
      '--dsw-specific-selector': { light: 'rgb(245, 236, 226)', dark: 'rgb(50, 44, 39)' },
      '--dsw-alias-card-fill': { light: 'rgb(255, 252, 248)', dark: 'rgb(45, 40, 36)' },
      '--dsw-alias-card-fill-hover': { light: 'rgb(250, 244, 237)', dark: 'rgb(52, 46, 41)' },
    }

    let currentT = key => zh[key] ?? en[key] ?? key

    function normalizeName(value) {
      if (typeof value !== 'string') return ''
      const cleaned = value
        .replace(/[\u0000-\u001f\u007f]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
      return Array.from(cleaned).slice(0, NAME_LIMIT).join('')
    }

    function normalizeFontName(value) {
      if (typeof value !== 'string') return ''
      const cleaned = value
        .replace(/[\u0000-\u001f\u007f]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
      return Array.from(cleaned).slice(0, FONT_NAME_LIMIT).join('')
    }

    function withFontOption(options, value) {
      const normalized = normalizeFontName(value)
      if (!normalized || options.some(option => option.value === normalized)) return options
      return [...options, { value: normalized, label: normalized }]
    }

    function previewFontFamily(value, kind) {
      const fallback = kind === 'chinese' ? DEFAULT_CHINESE_FONT : DEFAULT_ENGLISH_FONT
      const family = JSON.stringify(normalizeFontName(value) || fallback)
      return kind === 'chinese'
        ? family + ', "Source Han Sans SC", "Noto Sans SC", "Microsoft YaHei", "微软雅黑", "PingFang SC", sans-serif'
        : family + ', "Segoe UI", Arial, sans-serif'
    }

    function isAvatarDataUrl(value) {
      return typeof value === 'string'
        && value.length <= AVATAR_LIMIT
        && /^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(value)
    }

    function sleep(ms) {
      return new Promise(resolve => setTimeout(resolve, ms))
    }

    async function postProfile(action, profile) {
      const body = profile === undefined ? { action } : { action, profile }
      let response
      try {
        response = await fetch(PROFILE_ROUTE, {
          method: 'POST',
          credentials: 'same-origin',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(body),
        })
      } catch {
        const failure = new Error('network')
        failure.retryable = true
        throw failure
      }
      if (!response.ok) {
        const failure = new Error('HTTP ' + response.status)
        failure.retryable = response.status >= 500 || response.status === 404
        throw failure
      }
      let reply
      try {
        reply = await response.json()
      } catch {
        const failure = new Error('invalid-response')
        failure.retryable = true
        throw failure
      }
      if (!reply || reply.ok !== true) {
        const failure = new Error(reply && reply.code ? reply.code : 'request-failed')
        failure.retryable = false
        throw failure
      }
      return reply.value
    }

    function createProfileStore(transport) {
      let state = {
        status: 'loading',
        displayName: '',
        avatar: null,
        chineseFont: DEFAULT_CHINESE_FONT,
        englishFont: DEFAULT_ENGLISH_FONT,
      }
      const listeners = new Set()
      let loadSequence = 0
      let saveSequence = Promise.resolve()

      const emit = () => {
        for (const listener of [...listeners]) {
          try { listener() } catch {}
        }
      }
      const publish = (next) => {
        state = next
        emit()
      }
      const normalize = (value) => ({
        status: 'ready',
        displayName: normalizeName(value && value.displayName),
        avatar: value && isAvatarDataUrl(value.avatar) ? value.avatar : null,
        chineseFont: normalizeFontName(value && value.chineseFont) || DEFAULT_CHINESE_FONT,
        englishFont: normalizeFontName(value && value.englishFont) || DEFAULT_ENGLISH_FONT,
      })

      const load = async () => {
        const sequence = ++loadSequence
        publish({ ...state, status: 'loading' })
        for (let attempt = 0; attempt < 5; attempt += 1) {
          try {
            const value = await transport.load()
            if (sequence !== loadSequence) return
            publish(normalize(value))
            return
          } catch (error) {
            if (error && error.retryable === false) break
            if (attempt < 4) await sleep(250)
          }
        }
        if (sequence !== loadSequence) return
        publish({ ...state, status: 'error' })
      }

      const save = (patch) => {
        const task = saveSequence.then(async () => {
          if (state.status !== 'ready') return { ok: false, error: 'not-ready' }
          try {
            const profile = {
              displayName: state.displayName,
              avatar: state.avatar,
              chineseFont: state.chineseFont,
              englishFont: state.englishFont,
              ...patch,
            }
            const value = await transport.save(profile)
            const next = normalize(value)
            publish(next)
            return { ok: true, value: next }
          } catch {
            return { ok: false, error: 'storage' }
          }
        })
        saveSequence = task.then(() => {}, () => {})
        return task
      }

      return {
        getSnapshot() { return state },
        subscribe(listener) {
          listeners.add(listener)
          return () => { listeners.delete(listener) }
        },
        load,
        setDisplayName(value) {
          return save({ displayName: normalizeName(value) })
        },
        setAvatar(avatar) {
          if (!isAvatarDataUrl(avatar)) return Promise.resolve({ ok: false, error: 'invalid' })
          return save({ avatar })
        },
        clearAvatar() {
          return save({ avatar: null })
        },
        setFonts(fonts) {
          return save({
            chineseFont: normalizeFontName(fonts && fonts.chineseFont) || DEFAULT_CHINESE_FONT,
            englishFont: normalizeFontName(fonts && fonts.englishFont) || DEFAULT_ENGLISH_FONT,
          })
        },
      }
    }

    let profileStore = null

    function useProfile(store) {
      const [snapshot, setSnapshot] = React.useState(() => store.getSnapshot())
      React.useEffect(() => {
        let active = true
        const sync = () => { if (active) setSnapshot(store.getSnapshot()) }
        sync()
        const unsubscribe = store.subscribe(sync)
        return () => {
          active = false
          if (typeof unsubscribe === 'function') unsubscribe()
        }
      }, [store])
      return snapshot
    }

    function FlowerAvatar() {
      return h('svg', {
        className: 'cm-avatarSvg',
        viewBox: '0 0 64 64',
        'aria-hidden': 'true',
        focusable: 'false',
      },
        h('circle', { cx: 32, cy: 32, r: 32, fill: '#fff2e2' }),
        h('g', { fill: '#e58a45' },
          [0, 72, 144, 216, 288].map(angle => h('ellipse', {
            key: angle,
            cx: 32,
            cy: 17,
            rx: 7,
            ry: 12,
            transform: 'rotate(' + angle + ' 32 32)',
          })),
        ),
        h('circle', { cx: 32, cy: 32, r: 9, fill: '#7a4a2c' }),
        h('circle', { cx: 29.5, cy: 29.5, r: 2.4, fill: '#f8d8ba' }),
      )
    }

    function MoeAvatar({ avatar }) {
      if (avatar) {
        return h('img', {
          className: 'cm-avatarImage',
          src: avatar,
          alt: '',
          draggable: false,
        })
      }
      return h(FlowerAvatar)
    }

    function MoeSectionIcon({ size = 16 }) {
      return h('svg', {
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        'aria-hidden': 'true',
        focusable: 'false',
        fill: 'none',
      },
        h('g', { fill: 'currentColor', opacity: 0.9 },
          h('circle', { cx: 12, cy: 5.5, r: 3 }),
          h('circle', { cx: 17.3, cy: 9.2, r: 3 }),
          h('circle', { cx: 15.2, cy: 15.4, r: 3 }),
          h('circle', { cx: 8.8, cy: 15.4, r: 3 }),
          h('circle', { cx: 6.7, cy: 9.2, r: 3 }),
        ),
        h('circle', { cx: 12, cy: 11.2, r: 2.4, fill: 'var(--dsw-alias-bg-layer-2)' }),
      )
    }

    function BrandMark() {
      return h('img', {
        className: 'cm-brand-mark',
        src: brandImageUrl || FALLBACK_AVATAR,
        width: 40,
        height: 40,
        alt: '',
        draggable: false,
        onError: event => {
          if (event && event.currentTarget && event.currentTarget.src !== FALLBACK_AVATAR) {
            event.currentTarget.src = FALLBACK_AVATAR
          }
        },
      })
    }

    function BrandName() {
      return h('span', { className: 'cm-brand-name' }, 'Claude')
    }

    function HeroBrandMark(props) {
      const className = ['cm-hero-mark', props.className].filter(Boolean).join(' ')
      return h('img', {
        className,
        src: brandImageUrl || FALLBACK_AVATAR,
        width: 60,
        height: 60,
        alt: '',
        draggable: false,
        onError: event => {
          if (event && event.currentTarget && event.currentTarget.src !== FALLBACK_AVATAR) {
            event.currentTarget.src = FALLBACK_AVATAR
          }
        },
      })
    }

    function avatarErrorKey(code) {
      if (code === 'type') return 'avatar.errorType'
      if (code === 'size') return 'avatar.errorSize'
      if (code === 'large') return 'avatar.errorLarge'
      if (code === 'storage') return 'avatar.errorStorage'
      return 'avatar.errorRead'
    }

    async function fileToAvatarDataUrl(file) {
      if (!file || typeof file.type !== 'string'
        || !['image/png', 'image/jpeg', 'image/webp', 'image/gif'].includes(file.type)) {
        return { ok: false, code: 'type' }
      }
      if (typeof file.size === 'number' && file.size > MAX_FILE_BYTES) {
        return { ok: false, code: 'size' }
      }
      if (typeof URL === 'undefined' || typeof URL.createObjectURL !== 'function'
        || typeof Image === 'undefined' || typeof document === 'undefined') {
        return { ok: false, code: 'read' }
      }
      const objectUrl = URL.createObjectURL(file)
      try {
        const image = await new Promise((resolve, reject) => {
          const img = new Image()
          img.onload = () => { resolve(img) }
          img.onerror = () => { reject(new Error('read')) }
          img.src = objectUrl
        })
        const width = image.naturalWidth || image.width || 0
        const height = image.naturalHeight || image.height || 0
        const side = Math.min(width, height)
        if (!side) return { ok: false, code: 'read' }
        const canvas = document.createElement('canvas')
        canvas.width = AVATAR_SIZE
        canvas.height = AVATAR_SIZE
        const context = canvas.getContext('2d')
        if (!context) return { ok: false, code: 'read' }
        context.imageSmoothingEnabled = true
        if ('imageSmoothingQuality' in context) context.imageSmoothingQuality = 'high'
        context.drawImage(
          image,
          (width - side) / 2,
          (height - side) / 2,
          side,
          side,
          0,
          0,
          AVATAR_SIZE,
          AVATAR_SIZE,
        )
        let data = canvas.toDataURL('image/webp', 0.9)
        if (!data.startsWith('data:image/webp')) data = canvas.toDataURL('image/png')
        if (!isAvatarDataUrl(data)) return { ok: false, code: 'large' }
        return { ok: true, data }
      } catch {
        return { ok: false, code: 'read' }
      } finally {
        try { URL.revokeObjectURL(objectUrl) } catch {}
      }
    }

    function ProfileSettings(props) {
      const t = props.t || currentT
      const profile = useProfile(profileStore)
      const [draft, setDraft] = React.useState(profile.displayName)
      const [dirty, setDirty] = React.useState(false)
      const [processing, setProcessing] = React.useState(false)
      const [saving, setSaving] = React.useState(null)
      const [status, setStatus] = React.useState(null)
      const [draftChineseFont, setDraftChineseFont] = React.useState(profile.chineseFont)
      const [draftEnglishFont, setDraftEnglishFont] = React.useState(profile.englishFont)
      const [fontSaving, setFontSaving] = React.useState(false)
      const [fontStatus, setFontStatus] = React.useState(null)
      const fileRef = React.useRef(null)
      const mounted = React.useRef(true)
      const fontDrafts = React.useRef({ chineseFont: profile.chineseFont, englishFont: profile.englishFont })
      const fontInitialized = React.useRef(false)
      const fontSaveSeq = React.useRef(0)

      React.useEffect(() => {
        mounted.current = true
        return () => { mounted.current = false }
      }, [])

      React.useEffect(() => {
        if (!dirty && profile.status === 'ready') setDraft(profile.displayName)
      }, [profile.displayName, profile.status, dirty])

      React.useEffect(() => {
        if (profile.status !== 'ready' || fontInitialized.current) return
        fontInitialized.current = true
        const next = { chineseFont: profile.chineseFont, englishFont: profile.englishFont }
        fontDrafts.current = next
        setDraftChineseFont(next.chineseFont)
        setDraftEnglishFont(next.englishFont)
      }, [profile.status, profile.chineseFont, profile.englishFont])

      const ready = profile.status === 'ready'
      const busy = processing || saving !== null
      const selectedChineseFont = normalizeFontName(draftChineseFont) || DEFAULT_CHINESE_FONT
      const selectedEnglishFont = normalizeFontName(draftEnglishFont) || DEFAULT_ENGLISH_FONT
      const chineseFontOptions = withFontOption(CHINESE_FONT_OPTIONS, selectedChineseFont)
      const englishFontOptions = withFontOption(ENGLISH_FONT_OPTIONS, selectedEnglishFont)

      const saveName = async event => {
        if (event) event.preventDefault()
        if (!ready || busy) return
        setStatus(null)
        setSaving('name')
        const result = await profileStore.setDisplayName(draft)
        if (!mounted.current) return
        setSaving(null)
        if (result.ok) {
          setDraft(result.value.displayName)
          setDirty(false)
          setStatus({ tone: 'ok', key: 'name.saved' })
        } else {
          setStatus({ tone: 'error', key: 'name.errorStorage' })
        }
      }

      const chooseAvatar = () => {
        if (!ready || busy) return
        if (fileRef.current) fileRef.current.click()
      }

      const onFile = async event => {
        const input = event.target
        const file = input && input.files && input.files[0]
        if (input) input.value = ''
        if (!file || !ready || busy) return
        setStatus(null)
        setProcessing(true)
        const result = await fileToAvatarDataUrl(file)
        if (!mounted.current) return
        if (!result.ok) {
          setProcessing(false)
          setStatus({ tone: 'error', key: avatarErrorKey(result.code) })
          return
        }
        setProcessing(false)
        setSaving('avatar')
        const saved = await profileStore.setAvatar(result.data)
        if (!mounted.current) return
        setSaving(null)
        setStatus(saved.ok
          ? { tone: 'ok', key: 'avatar.saved' }
          : { tone: 'error', key: 'avatar.errorStorage' })
      }

      const removeAvatar = async () => {
        if (!ready || busy) return
        setStatus(null)
        setSaving('remove')
        const result = await profileStore.clearAvatar()
        if (!mounted.current) return
        setSaving(null)
        setStatus(result.ok
          ? { tone: 'ok', key: 'avatar.removed' }
          : { tone: 'error', key: 'avatar.errorStorage' })
      }

      const selectFont = (kind, value) => {
        if (!ready || busy) return
        const next = { ...fontDrafts.current, [kind]: value }
        fontDrafts.current = next
        setDraftChineseFont(next.chineseFont)
        setDraftEnglishFont(next.englishFont)
        setFontStatus(null)
        const sequence = ++fontSaveSeq.current
        setFontSaving(true)
        void profileStore.setFonts(next).then(result => {
          if (!mounted.current || sequence !== fontSaveSeq.current) return
          setFontSaving(false)
          if (result.ok) {
            setFontStatus({ tone: 'ok', key: 'fonts.saved' })
            return
          }
          const saved = profileStore.getSnapshot()
          const restored = { chineseFont: saved.chineseFont, englishFont: saved.englishFont }
          fontDrafts.current = restored
          setDraftChineseFont(restored.chineseFont)
          setDraftEnglishFont(restored.englishFont)
          setFontStatus({ tone: 'error', key: 'fonts.errorStorage' })
        })
      }

      const retry = () => {
        setStatus(null)
        void profileStore.load()
      }

      const card = !ready
        ? h('div', { className: 'cm-card', 'data-claude-moe-pending': profile.status },
          profile.status === 'loading'
            ? h('p', { className: 'cm-help', role: 'status' }, t('profile.loading'))
            : h('div', { className: 'cm-field' },
              h('p', { className: 'cm-help', role: 'alert' }, t('profile.loadError')),
              h('button', { type: 'button', className: 'cm-button', onClick: retry }, t('profile.retry')),
            ),
        )
        : h('div', { className: 'cm-card' },
          h('h3', { className: 'cm-cardTitle' }, t('profile.title')),
          h('p', { className: 'cm-help' }, t('profile.description')),
          h('form', { className: 'cm-field', onSubmit: saveName },
            h('label', { className: 'cm-label', htmlFor: 'cm-display-name' }, t('name.label')),
            h('div', { className: 'cm-nameRow' },
              h('input', {
                id: 'cm-display-name',
                className: 'cm-input',
                type: 'text',
                value: draft,
                maxLength: NAME_LIMIT,
                autoComplete: 'off',
                spellCheck: false,
                disabled: busy,
                placeholder: t('name.placeholder'),
                'aria-describedby': 'cm-name-help',
                onChange: event => {
                  setDraft(event.target.value)
                  setDirty(true)
                  setStatus(null)
                },
              }),
              h('button', {
                type: 'submit',
                className: 'cm-button cm-buttonPrimary',
                disabled: busy,
              }, saving === 'name' ? t('name.saving') : t('name.save')),
            ),
            h('span', { id: 'cm-name-help', className: 'cm-help' }, t('name.help')),
          ),
          h('div', { className: 'cm-divider' }),
          h('div', { className: 'cm-field' },
            h('span', { id: 'cm-avatar-label', className: 'cm-label' }, t('avatar.label')),
            h('div', {
              className: 'cm-avatarRow',
              role: 'group',
              'aria-labelledby': 'cm-avatar-label',
              'aria-describedby': 'cm-avatar-help',
            },
              h('span', {
                className: 'cm-avatarPreview',
                role: 'img',
                'aria-label': t('avatar.previewTitle'),
              }, h(MoeAvatar, { avatar: profile.avatar })),
              h('div', { className: 'cm-avatarActions' },
                h('input', {
                  ref: fileRef,
                  className: 'cm-fileInput',
                  type: 'file',
                  accept: 'image/png,image/jpeg,image/webp,image/gif',
                  tabIndex: -1,
                  onChange: onFile,
                }),
                h('button', {
                  type: 'button',
                  className: 'cm-button',
                  disabled: busy,
                  onClick: chooseAvatar,
                }, processing ? t('avatar.processing') : t('avatar.choose')),
                h('button', {
                  type: 'button',
                  className: 'cm-button',
                  disabled: busy || !profile.avatar,
                  onClick: removeAvatar,
                }, saving === 'remove' ? t('avatar.removing') : t('avatar.remove')),
              ),
            ),
            h('span', { id: 'cm-avatar-help', className: 'cm-help' }, t('avatar.help')),
          ),
          status === null ? null : h('div', {
            className: 'cm-status',
            'data-tone': status.tone,
            role: status.tone === 'error' ? 'alert' : 'status',
          }, t(status.key)),
        )

      const fontsCard = !ready ? null : h('div', {
        className: 'cm-card',
        'data-claude-moe-fonts': '',
      },
        h('h3', { className: 'cm-cardTitle' }, t('fonts.title')),
        h('p', { className: 'cm-help' }, t('fonts.description')),
        h('div', { className: 'cm-fontGrid' },
          h('div', { className: 'cm-fontColumn' },
            h('label', { className: 'cm-label', htmlFor: 'cm-font-zh' }, t('fonts.chinese')),
            h('select', {
              id: 'cm-font-zh',
              className: 'cm-select',
              value: selectedChineseFont,
              disabled: busy,
              'aria-describedby': 'cm-font-help',
              onChange: event => selectFont('chineseFont', event.target.value),
            }, chineseFontOptions.map(option => h('option', {
              key: option.value,
              value: option.value,
            }, option.label))),
            h('div', { className: 'cm-fontPreviewBox' },
              h('span', { className: 'cm-fontPreviewCaption' }, t('fonts.chinesePreview')),
              h('div', {
                className: 'cm-fontPreview cm-fontPreviewZh',
                style: { fontFamily: previewFontFamily(selectedChineseFont, 'chinese') },
              }, CHINESE_PREVIEW_TEXT),
            ),
          ),
          h('div', { className: 'cm-fontColumn' },
            h('label', { className: 'cm-label', htmlFor: 'cm-font-en' }, t('fonts.english')),
            h('select', {
              id: 'cm-font-en',
              className: 'cm-select',
              value: selectedEnglishFont,
              disabled: busy,
              'aria-describedby': 'cm-font-help',
              onChange: event => selectFont('englishFont', event.target.value),
            }, englishFontOptions.map(option => h('option', {
              key: option.value,
              value: option.value,
            }, option.label))),
            h('div', { className: 'cm-fontPreviewBox' },
              h('span', { className: 'cm-fontPreviewCaption' }, t('fonts.englishPreview')),
              h('div', {
                className: 'cm-fontPreview cm-fontPreviewEn',
                style: { fontFamily: previewFontFamily(selectedEnglishFont, 'english') },
              }, ENGLISH_PREVIEW_TEXT),
            ),
          ),
        ),
        h('span', { id: 'cm-font-help', className: 'cm-help' }, t('fonts.help')),
        fontSaving
          ? h('div', { className: 'cm-status', role: 'status' }, t('fonts.saving'))
          : (fontStatus === null ? null : h('div', {
              className: 'cm-status',
              'data-tone': fontStatus.tone,
              role: fontStatus.tone === 'error' ? 'alert' : 'status',
            }, t(fontStatus.key))),
      )

      return h('section', {
        className: 'cm-settings',
        'data-claude-moe-settings': '',
        'aria-labelledby': 'cm-settings-title',
      },
        h('header', { className: 'cm-settingsHeader' },
          h('h2', { id: 'cm-settings-title', className: 'cm-settingsTitle' }, t('section.title')),
          h('p', { className: 'cm-settingsDescription' }, t('section.description')),
        ),
        card,
        fontsCard,
        h('p', { className: 'cm-note' }, t('note.local')),
      )
    }

    let videoUrl = null
    const videoElements = new Set()

    function getVideoUrl() {
      if (videoUrl) return videoUrl
      try {
        const binary = atob(VIDEO_BASE64)
        const bytes = new Uint8Array(binary.length)
        for (let index = 0; index < binary.length; index += 1) {
          bytes[index] = binary.charCodeAt(index)
        }
        videoUrl = URL.createObjectURL(new Blob([bytes], { type: 'video/mp4' }))
        return videoUrl
      } catch {
        return null
      }
    }

    function prefersReducedMotion() {
      try {
        return typeof window !== 'undefined'
          && typeof window.matchMedia === 'function'
          && window.matchMedia('(prefers-reduced-motion: reduce)').matches === true
      } catch {
        return false
      }
    }

    function syncVideoPlayback() {
      const hidden = typeof document !== 'undefined' && document.hidden === true
      const reduced = prefersReducedMotion()
      const bootSplash = typeof window !== 'undefined' && window.__DSH_CLAUDE_MOE_BOOT_SPLASH__ === true
      let played = false
      for (const video of videoElements) {
        try {
          const hasSource = Boolean(video.getAttribute && video.getAttribute('src'))
          if (!hidden && !reduced && !bootSplash && !played && hasSource) {
            played = true
            if (video.paused) {
              const promise = video.play()
              if (promise && typeof promise.catch === 'function') promise.catch(() => {})
            }
          } else if (!video.paused) {
            video.pause()
          }
        } catch {}
      }
    }

    function MoeFrame(props) {
      const videoRef = React.useRef(null)
      const [videoSrc, setVideoSrc] = React.useState(null)

      React.useEffect(() => {
        let cancelled = false
        const timer = window.setTimeout(() => {
          if (cancelled) return
          const url = getVideoUrl()
          if (url) setVideoSrc(url)
        }, 120)
        return () => {
          cancelled = true
          window.clearTimeout(timer)
        }
      }, [])

      React.useEffect(() => {
        const video = videoRef.current
        if (!video) return undefined
        try {
          video.muted = true
          if ('defaultMuted' in video) video.defaultMuted = true
        } catch {}
        videoElements.add(video)
        syncVideoPlayback()
        const onVisibility = () => syncVideoPlayback()
        const onMotion = () => syncVideoPlayback()
        const onBootSplashDone = () => syncVideoPlayback()
        document.addEventListener('visibilitychange', onVisibility)
        window.addEventListener('claude-moe-theme:boot-splash-done', onBootSplashDone)
        const media = typeof window.matchMedia === 'function'
          ? window.matchMedia('(prefers-reduced-motion: reduce)')
          : null
        if (media) {
          if (typeof media.addEventListener === 'function') media.addEventListener('change', onMotion)
          else if (typeof media.addListener === 'function') media.addListener(onMotion)
        }
        return () => {
          document.removeEventListener('visibilitychange', onVisibility)
          window.removeEventListener('claude-moe-theme:boot-splash-done', onBootSplashDone)
          if (media) {
            if (typeof media.removeEventListener === 'function') media.removeEventListener('change', onMotion)
            else if (typeof media.removeListener === 'function') media.removeListener(onMotion)
          }
          videoElements.delete(video)
          try { video.pause() } catch {}
          syncVideoPlayback()
        }
      }, [])

      React.useEffect(() => {
        syncVideoPlayback()
      }, [videoSrc])

      return h('div', {
        className: 'cm-frame',
        'data-claude-moe-frame': '',
      },
        h('div', {
          className: 'cm-backdrop',
          'aria-hidden': 'true',
          style: posterUrl ? { backgroundImage: 'url("' + posterUrl + '")' } : undefined,
        },
          h('video', {
            ref: videoRef,
            className: 'cm-video',
            src: videoSrc || undefined,
            poster: posterUrl || undefined,
            muted: true,
            loop: true,
            playsInline: true,
            preload: 'auto',
            disablePictureInPicture: true,
            tabIndex: -1,
            'aria-hidden': 'true',
          }),
          h('div', { className: 'cm-wash' }),
        ),
        props.children,
      )
    }

    function apply(ctx) {
      profileStore = createProfileStore({
        load: () => postProfile('get'),
        save: (profile) => postProfile('set', profile),
      })
      void profileStore.load()

      ctx.effect(() => {
        const dispose = ctx.locale.register(NS, { en, zh })
        if (typeof ctx.locale.bind === 'function') {
          const bound = ctx.locale.bind(NS)
          if (typeof bound === 'function') currentT = bound
        }
        return dispose
      }, 'claude-moe-theme: dictionaries')

      ctx.effect(() => {
        if (typeof document === 'undefined' || !document.documentElement) return undefined
        const root = document.documentElement
        const update = () => {
          const state = profileStore.getSnapshot()
          const name = state.displayName || currentT('profile.defaultName')
          root.style.setProperty('--cm-display-name', JSON.stringify(name))
          root.style.setProperty('--cm-avatar-url', 'url("' + (state.avatar || FALLBACK_AVATAR) + '")')
          root.style.setProperty('--cm-chinese-font', JSON.stringify(normalizeFontName(state.chineseFont) || DEFAULT_CHINESE_FONT))
          root.style.setProperty('--cm-english-font', JSON.stringify(normalizeFontName(state.englishFont) || DEFAULT_ENGLISH_FONT))
          if (state.status === 'ready') root.setAttribute('data-cm-profile', 'ready')
          else root.removeAttribute('data-cm-profile')
        }
        update()
        const unsubscribe = profileStore.subscribe(update)
        const unsubscribeLocale = typeof ctx.locale.subscribe === 'function'
          ? ctx.locale.subscribe(update)
          : undefined
        return () => {
          if (typeof unsubscribe === 'function') unsubscribe()
          if (typeof unsubscribeLocale === 'function') unsubscribeLocale()
          root.removeAttribute('data-cm-profile')
          root.style.removeProperty('--cm-display-name')
          root.style.removeProperty('--cm-avatar-url')
          root.style.removeProperty('--cm-chinese-font')
          root.style.removeProperty('--cm-english-font')
        }
      }, 'claude-moe-theme: sidebar account display')

      ctx.effect(() => {
        if (typeof document === 'undefined' || !document.head) return undefined
        const style = document.createElement('style')
        style.dataset.plugin = PACKAGE
        style.dataset.pluginCss = PACKAGE + '/client.css'
        style.textContent = CSS
        document.head.appendChild(style)
        return () => { style.remove() }
      }, 'claude-moe-theme: styles')

      // The running row is owned by the chat plugin and has no slot for
      // additional data. Mirror its localized duration from the hidden
      // TextShimmer and the current session's model seat into CSS, so the
      // themed row can render: <star> <model> 工作中 <duration>.
      ctx.effect(() => {
        if (typeof document === 'undefined' || typeof window === 'undefined') return undefined
        const durationPatterns = {
          zh: { prefix: '深度求索中，用时 ', suffix: ' ···' },
          en: { prefix: 'Deep diving for ', suffix: ' ···' },
          ja: { prefix: '', suffix: ' の間深く分析中 ···' },
          es: { prefix: 'Razonando a fondo durante ', suffix: ' ···' },
          fr: { prefix: 'Réflexion approfondie depuis ', suffix: ' ···' },
          de: { prefix: 'Gründliches Nachdenken seit ', suffix: ' ···' },
          ru: { prefix: 'Глубокое размышление в течение ', suffix: ' ···' },
          pt: { prefix: 'Raciocínio profundo há ', suffix: ' ···' },
        }
        const modelSeatButtons = '[data-slot="conversation.input.model"] button[aria-haspopup="menu"]'
        const currentLanguage = () => String(document.documentElement.lang || 'zh').toLowerCase().split(/[-_]/)[0]
        const durationFrom = (label) => {
          const pattern = durationPatterns[currentLanguage()]
          if (!pattern || !label.endsWith(pattern.suffix)) return ''
          if (pattern.prefix && !label.startsWith(pattern.prefix)) return ''
          const end = label.length - pattern.suffix.length
          const start = pattern.prefix.length
          return end > start ? label.slice(start, end).trim() : ''
        }
        const modelButtonFor = (row) => {
          const session = typeof row.closest === 'function'
            ? row.closest('[data-slot="conversation.session"]')
            : null
          if (session) {
            const buttons = Array.from(session.querySelectorAll(modelSeatButtons))
            const visible = buttons.find(button => button.getClientRects().length > 0)
            if (visible || buttons[0]) return visible || buttons[0]
          }
          const buttons = Array.from(document.querySelectorAll(modelSeatButtons))
          return buttons.find(button => button.getClientRects().length > 0
            && button.querySelector('[data-provider-id][data-model-id]'))
            || buttons.find(button => button.querySelector('[data-provider-id][data-model-id]'))
            || buttons.find(button => button.getClientRects().length > 0)
            || null
        }
        const modelNameFrom = (row) => {
          const button = modelButtonFor(row)
          if (!button) return 'Claude Code'
          const selected = button.querySelector('[data-provider-id][data-model-id]')
          if (!selected) return 'Claude Code'
          const title = String(button.getAttribute('title') || '').trim()
          const titleModel = title.split(' · ')[0].trim()
          if (titleModel) return titleModel
          return String(selected.textContent || '').trim() || 'Claude Code'
        }
        const labelOf = (row) => {
          const shimmer = row.querySelector('[data-shimmer]')
          let label = shimmer ? shimmer.textContent || '' : ''
          if (!label) {
            const copy = row.querySelector('[data-shimmer-text]')
            label = copy ? copy.getAttribute('data-shimmer-text') || '' : ''
          }
          return label
        }
        const labelled = new Set()
        const update = () => {
          const running = new Set(Array.from(document.querySelectorAll('[data-chat-running]:not([data-holding])')))
          for (const row of labelled) {
            if (running.has(row)) continue
            row.style.removeProperty('--cm-running-label')
            labelled.delete(row)
          }
          for (const row of running) {
            const duration = durationFrom(labelOf(row))
            const model = modelNameFrom(row)
            const label = duration ? model + ' 工作中 ' + duration : model + ' 工作中'
            const value = JSON.stringify(label)
            if (row.style.getPropertyValue('--cm-running-label') !== value) {
              row.style.setProperty('--cm-running-label', value)
            }
            labelled.add(row)
          }
        }
        const timer = window.setInterval(update, 400)
        update()
        return () => {
          window.clearInterval(timer)
          for (const row of labelled) {
            try { row.style.removeProperty('--cm-running-label') } catch {}
          }
          labelled.clear()
        }
      }, 'claude-moe-theme: running model label')

      ctx.effect(() => () => {
        for (const video of videoElements) {
          try { video.pause() } catch {}
        }
        videoElements.clear()
        if (videoUrl) {
          try { URL.revokeObjectURL(videoUrl) } catch {}
          videoUrl = null
        }
      }, 'claude-moe-theme: media')

      ctx.inject(['theme'], scope => {
        scope.effect(() => {
          if (!scope.theme || typeof scope.theme.overrideTokens !== 'function') return undefined
          return scope.theme.overrideTokens(PACKAGE, THEME_TOKENS)
        }, 'claude-moe-theme: theme tokens')
      })

      ctx.slots.inject('conversation.hero.frame', () => ctx.slots.register({
        name: 'conversation.hero.frame',
        id: 'claude-moe-background',
      }, MoeFrame))

      ctx.slots.inject('conversation.hero.brand.mark', () => ctx.slots.register({
        name: 'conversation.hero.brand.mark',
        priority: -1000,
      }, HeroBrandMark))

      ctx.slots.inject('sidebar.brand.mark', () => ctx.slots.register({
        name: 'sidebar.brand.mark',
        priority: -1000,
      }, BrandMark))

      ctx.slots.inject('sidebar.brand.name', () => ctx.slots.register({
        name: 'sidebar.brand.name',
        priority: -1000,
      }, BrandName))

      ctx.slots.inject('settings.section', () => ctx.slots.register({
        name: 'settings.section',
        id: SECTION_ID,
        order: 30,
        label: () => currentT('section.title'),
        locale: NS,
      }, ProfileSettings))

      ctx.slots.inject('settings.section.icon', () => ctx.slots.register({
        name: 'settings.section.icon',
        id: SECTION_ID,
        order: 30,
      }, MoeSectionIcon))

      // The Host-injected startup splash stays visible until this flag is set;
      // this is the point where this client plugin has finished loading and
      // registering its slots, so skipping becomes available.
      if (typeof window !== 'undefined') {
        window.__DSH_CLAUDE_MOE_PLUGIN_READY__ = true
      }
    }

    return {
      inject: ['slots', 'locale'],
      apply,
      __testing: { createProfileStore, normalizeName, isAvatarDataUrl },
    }
  },
})
