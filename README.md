# Claude Moe 主题（DeepSeek Harness）

把上游 [Inanis404/claude-moe-theme](https://github.com/Inanis404/claude-moe-theme)
的聊天背景移植到 DeepSeek Harness Web GUI，并用本机资料覆盖侧栏账户菜单的头像和用户名：

- 聊天内容区后方播放原主题的循环背景视频；侧栏、标题栏和输入框保持可见、可操作。
- 启动/刷新 Web GUI 时先播放原主题的线稿上色、人物睁眼开场动画（静音），覆盖 DSH 页面直到 Claude Moe 客户端插件加载完成；动画开始后仍需插件加载完成才允许跳过（点击、Esc、空格或回车）。正常结束后自动恢复 DSH 界面。
- 在 Windows 桌面客户端中，开场期间会把 Electron 原生标题栏覆盖层（右上角最小化、最大化、关闭按钮）临时透明化，让开场动画覆盖这三个按钮；结束后恢复主题配色。
- 暖琥珀 / 奶油色配色，跟随 DSH 的浅色 / 深色模式切换。
- 主题文字字体：默认英文、数字使用本机的 **SAO UI**，中文使用本机的 **思源黑体**（Source Han Sans SC / Noto Sans SC 作为回退）。可在 **设置 → Claude Moe → 字体** 中分别选择中文字体和英文字体，并用两个实时预览框查看“克劳德大小姐”和“Claude”的字体效果。主题生效时会覆盖 DSH 的正文和品牌字体设置；代码块和终端仍保留各自的等宽字体。
- 侧栏底部的账户菜单显示 Claude Moe 的头像和用户名（头像显示为 40×40）；侧栏收起时只显示头像，菜单仍可打开设置、联系我们和登录/退出。
- 侧栏顶部、**新会话**按钮上方的品牌按钮改为 40×40 的用户 Q 版图片，侧栏品牌行高度调整为 72px；品牌文字默认使用 **SAO UI** 字体、`#F68351` 颜色，并跟随字体设置中的英文字体。点击它仍然触发新建会话。
- 客户端报告有可用更新时，侧栏用户名右侧的更新按钮显示为 15×15 的橙色 Claude AI 标志；点击仍打开客户端更新流程。
- 新会话界面的 **探索未至之境** 文字左侧图案也使用同一张 Q 版图片，尺寸为 60×60。
- 对话运行中的状态行改为 Claude Code 桌面端样式：隐藏原来的鲸鱼图标和“深度求索中 / 用时”文字，显示珊瑚色 Claude 星标和呼吸闪烁动画；星标后的文字为当前模型名称 +“工作中”+ 运行时长（例如 `DeepSeek-V3.2 工作中 3秒`）。模型名称和时长分别取自当前会话的模型选择控件与 DSH 自身的运行计时。
- **设置 → Claude Moe** 中可以修改显示用户名、选择或移除头像图片，以及选择中文字体和英文字体；字体卡片内的两个方框分别实时预览“克劳德大小姐”和“Claude”。
- 用户名、头像和字体选择保存在本机 DSH 的 profile 存储里（Host 的 JSON 存储），刷新、重启或本地端口变化后仍然保留；不会上传到远端，也不会发给模型。
- 同一时间只播放一个视频：启动开场播放期间聊天背景暂停；页面隐藏、最小化或系统启用“减少动态效果”时也会暂停。

## 安装（打包分发）

1. 解压 `Claude-moe-theme-For-DSH.zip`。
2. 在 DSH 打开 **Plugins → Add plugin（添加插件）**，选择解压后的 `Claude-moe-theme-For-DSH` 目录。
3. 确认 **Claude Moe theme** 已启用。若已安装旧版本，请先禁用或卸载旧条目再安装。
4. 用户名、头像和字体选择保存在目标 DSH profile 的本地存储中，不随 zip 分发；首次使用请在 **设置 → Claude Moe** 中重新设置。

## 使用

1. 点击左下角 **设置**。
2. 在设置导航中选择 **Claude Moe**。
3. 输入显示用户名并按 Enter 或点「保存」。
4. 点「选择图片」设置头像。支持 PNG、JPG、WebP、GIF（GIF 取第一帧），最大 8 MB；
   图片会在浏览器里居中裁成 256×256 的正方形并压缩，再保存到本机 DSH 配置。点「移除头像」可恢复默认花朵头像。
5. 在下方的「字体」卡片中分别选择中文字体和英文字体。选择后预览框会立即更新显示效果，选择会自动保存并应用到主题。

头像和用户名修改后会立即同步到侧栏账户菜单。若插件刚安装后没有看到新设置，刷新一下当前页面。

## 限制与说明

- 这是 DeepSeek Harness Web GUI 插件，不是 Claude Desktop 的 WSL 安装器。
  上游的 WSL 启动器、应用图标替换和 Fcitx 输入法集成没有移植；DSH 仍保留自己的启动流程，
  主题开场动画以覆盖层形式叠加在启动期间。
- 开场动画的跳过在 Claude Moe 客户端插件加载完成前不可用；正常加载完成后可点击、按 Esc、空格或回车跳过。
  若插件加载失败，开场遮罩会在 30 秒安全超时后自动移除，避免页面一直停在开场界面。
- 开场覆盖层作用于 Web GUI 的 HTTP(S) 页面；如果前端以 `file://` 方式加载，会跳过开场覆盖层以保留正常启动，其余主题功能照常。
- Windows 原生标题栏按钮仍由 Windows/Electron 绘制；插件能在开场期间让其视觉上透明，但系统级的悬停高亮和点击行为仍由窗口控制。
- 覆盖的是侧栏账户菜单的**可见显示**；真实账号、登录凭证、菜单项和 **设置 → Account** 页面保持原样，
  不会被改动。
- 用户名 / 头像保存在当前 DSH profile 的本地存储里，同一 profile 下连接的浏览器会看到同一份资料；
  它们不会跟随到另一个 DSH profile。
- 关闭插件会恢复 DSH 默认配色、默认背景、默认字体、原品牌/新会话图案，以及账户菜单原来的头像和用户名；已保存的资料仍留在本机 DSH 存储里，
  重新启用插件后会恢复显示。
- 要彻底移除，可在 **Plugins** 中禁用或卸载 `Claude Moe theme`。如果你之前在设置里设置了
  用户名 / 头像，它们不会影响 DSH 的账号或登录信息。

## 素材与许可

- 背景视频和海报来自上游仓库的 `runtime/chat-background.mp4` 与
  `runtime/chat-background.jpg`。上游代码采用 MIT 许可，但其图片、视频、角色和图标
  保留原有权利，不自动适用 MIT 许可；本插件不授予额外的媒体权利。详见 [NOTICE.md](NOTICE.md)。
- 启动开场页面、线稿底图/眼睛序列、合成音和睁眼视频来自上游的 `runtime/splash/`；
  其中线稿上色与合成音源自 `claude-desktop-splash`（Copyright 2026 Firefade0329，MIT，
  许可全文保留在 `splash/LICENSE`）。人物图片、视频和图标保留原有权利；本插件只以静音方式播放。
- 侧栏品牌和「探索未至之境」左侧使用的 Q 版图片由用户提供，不属于上游项目；其权利归原权利人。
- 主题默认使用的 **SAO UI**、**思源黑体 / Source Han Sans SC** 以及设置页中可选的字体均未随插件分发，而是读取本机已安装的系统字体；在未安装所选字体的环境中会回退到其他已安装字体或系统字体。
- 更新按钮使用的橙色 Claude 标志来自 [Simple Icons](https://simpleicons.org/?q=claude)（CC0 1.0）；Claude 名称和标志属于 Anthropic，仅用于本地显示定制。
- 本插件的其余代码采用 MIT 许可，见 [LICENSE](LICENSE)。
- 上游项目与本插件均不是 Anthropic 官方项目；侧栏的 Claude 文字与图片是本地显示定制。

## 开发说明

`client.js` 是浏览器半的运行时产物：预嵌入背景视频的 base64，并通过
`require.asset('plugins/@local/claude-moe-theme/assets/<海报文件>')` 引用带内容哈希的海报。
`src/client.template.js` 保留了未嵌入媒体前的模板，便于后续调整。
Host 半的 `index.js` 使用 DSH 的 JSON 存储保存个人资料和字体选择，并注册一个同源的
`/api/claude-moe-theme/profile` 读写路由；设置项、背景层、侧栏品牌和新会话图案注册在 Client 半的 slots 中，
侧栏账户菜单的可见头像/用户名由 `--cm-avatar-url`、`--cm-display-name` 两个 CSS 变量覆盖，
字体选择通过 `--cm-chinese-font`、`--cm-english-font` 变量应用到主题和品牌字体。
Q 版品牌图片作为带内容哈希的静态资源放在 `lib/assets/`，由 `require.asset` 引用。
Host 半通过 `webserver/index-inject` 读取并内联注入 `splash/boot.js`，并由
`/claude-moe-theme/splash` 前缀路由提供 `splash/` 下的原始开场 HTML/脚本/视频。
开场内容在临时的全屏 iframe 覆盖层中播放；`boot.js` 等待客户端插件在 `apply` 末尾设置
`window.__DSH_CLAUDE_MOE_PLUGIN_READY__` 后才放开跳过，等开场层结束后触发
`claude-moe-theme:boot-splash-done`，聊天背景再恢复播放。Windows 的桌面 preload 会读取
`--dsw-specific-sidebar-fill`、`--dsw-alias-label-primary` 来同步原生标题栏颜色，开场期间
`boot.js`（以及 `splash/index.html` 头部的兜底脚本）通过 `data-claude-moe-boot-splash` 临时把这两个
变量覆盖为透明，结束后清理。
