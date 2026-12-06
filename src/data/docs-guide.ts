import type { DocPage } from '../types';

export const GUIDE_DOCS: DocPage[] = [
  {
    id: 'quick-start',
    groupId: 'guide',
    icon: 'book',
    title: { zh: '快速开始', en: 'Quick Start' },
    description: {
      zh: '了解 HyperChanger 的运行要求、兼容性矩阵，并在数分钟内完成安装、作用域激活与安全配置。',
      en: 'Review system requirements and compatibility, then install, enable scopes, and configure HyperChanger safely.',
    },
    sections: [
      {
        id: 'overview',
        title: { zh: '项目简介', en: 'Project Overview' },
        html: {
          zh: `
            <p><strong>HyperChanger</strong> 是面向小米 <strong>HyperOS 4（Android 17）</strong>的现代 Xposed 模块（当前源码版本 <code>v1.2.3</code>，包名 <code>btm.m.os4.systemuihook</code>）。通过基于 MIUIX 与 COUI 构建的配套应用，你可以精细调整系统界面、通知与控制中心、超级岛、锁屏、Rust 桌面、系统设置、背屏及 22 款主流应用的外观与交互行为。</p>
            <div class="callout callout--warn">
              <div class="callout-title">测试阶段与系统限制</div>
              <p>项目主要面向特定版本的 HyperOS 4（Android 17）开发测试。应用启动时会检测 <code>ro.mi.os.version.code</code>：非 HyperOS 将直接退出，非 HyperOS 4 会提示风险。启用前请务必备份重要数据，并确保掌握在框架或 Recovery 中停用模块的方法。</p>
            </div>
          `,
          en: `
            <p><strong>HyperChanger</strong> is a modern Xposed module for Xiaomi <strong>HyperOS 4 (Android 17)</strong> (current source release <code>v1.2.3</code>, package <code>btm.m.os4.systemuihook</code>). Its companion app, built on MIUIX and COUI, configures System UI, notifications, Control Center, Super Island, the lock screen, the Rust launcher, Settings, the rear screen, and 22 popular apps.</p>
            <div class="callout callout--warn">
              <div class="callout-title">Testing Status & System Check</div>
              <p>The module primarily targets specific HyperOS 4 (Android 17) builds. At launch it inspects <code>ro.mi.os.version.code</code>: non-HyperOS devices exit immediately and non-HyperOS 4 builds show a risk warning. Always back up important data and keep a recovery path to disable modules before testing.</p>
            </div>
          `,
        },
      },
      {
        id: 'requirements',
        title: { zh: '兼容性与环境要求', en: 'Compatibility & Requirements' },
        html: {
          zh: `
            <div class="table-wrap">
              <table class="doc-table">
                <thead>
                  <tr><th>项目</th><th>要求说明</th></tr>
                </thead>
                <tbody>
                  <tr><td>主要适配环境</td><td>小米 HyperOS 4（Android 17）</td></tr>
                  <tr><td>最低安装版本</td><td>Android 15（<code>minSdk 35</code>），不等同于完整功能兼容</td></tr>
                  <tr><td>编译 / 目标 SDK</td><td>Android 17（<code>compileSdk 37</code> / <code>targetSdk 37</code>）</td></tr>
                  <tr><td>模块框架</td><td>Root + 支持现代 libxposed API 102 的 Vector（参考 canary-3114）或 LSPosed</td></tr>
                  <tr><td>原生库架构</td><td>仅支持 <code>arm64-v8a</code>（含预编译 <code>libhyperpatch.so</code> 及 C++ 原生补丁）</td></tr>
                  <tr><td>可选组件</td><td>各项功能需要设备上存在兼容版本的目标应用或系统组件</td></tr>
                </tbody>
              </table>
            </div>
            <p>框架身份来自当前已连接的 <code>libxposed</code> 服务；仅安装了管理器或启用 Root 模块并不代表 HyperChanger 已成功连接。点击首页框架卡片或“设置 → 模块安全”中的框架信息，可直接拉起对应的独立或寄生管理器。</p>
          `,
          en: `
            <div class="table-wrap">
              <table class="doc-table">
                <thead>
                  <tr><th>Item</th><th>Requirement</th></tr>
                </thead>
                <tbody>
                  <tr><td>Primary Target</td><td>Xiaomi HyperOS 4 (Android 17)</td></tr>
                  <tr><td>Minimum Install SDK</td><td>Android 15 (<code>minSdk 35</code>); does not imply full feature parity</td></tr>
                  <tr><td>Compile / Target SDK</td><td>Android 17 (<code>compileSdk 37</code> / <code>targetSdk 37</code>)</td></tr>
                  <tr><td>Framework</td><td>Root + Vector (canary-3114 baseline) or LSPosed with modern libxposed API 102</td></tr>
                  <tr><td>Native ABI</td><td><code>arm64-v8a</code> only (prebuilt <code>libhyperpatch.so</code> + C++ native patches)</td></tr>
                  <tr><td>Optional Components</td><td>Each feature requires a compatible target app or system component version</td></tr>
                </tbody>
              </table>
            </div>
            <p>Framework identity is resolved from the active <code>libxposed</code> service. Having a manager installed does not mean HyperChanger is connected. Tap the Home framework card or the entry under Settings -> Module safety to open its standalone or parasitic manager.</p>
          `,
        },
      },
      {
        id: 'installation',
        title: { zh: '安装与首次启用步骤', en: 'Installation & First-Time Setup' },
        html: {
          zh: `
            <ol>
              <li><strong>下载已签名 APK</strong>：前往 <a href="https://github.com/ColdP/HyperChanger/releases" target="_blank" rel="noopener">GitHub Releases</a> 下载最新版本（如 <code>HyperChanger-v1.2.3.apk</code>）并安装。</li>
              <li><strong>在框架中启用模块</strong>：打开 Vector 或 LSPosed 管理器，启用 HyperChanger，并<strong>仅勾选实际需要的功能作用域</strong>（避免全选造成不必要的 Hook 开销）。</li>
              <li><strong>完成引导与环境检查</strong>：打开 HyperChanger 配套应用，完成系统版本与框架连接状态检测，仔细阅读并确认《用户协议》《隐私政策》与《免责声明》。</li>
              <li><strong>开启功能并重启作用域</strong>：按需调整各项配置。根据页面提示，在应用内使用作用域重启功能重启对应目标进程使修改生效（桌面 Dock 仅需勾选 <code>com.miui.home</code> 并重启系统桌面即可，无需勾选系统框架）。</li>
            </ol>
          `,
          en: `
            <ol>
              <li><strong>Download the signed APK</strong>: Grab the latest release (such as <code>HyperChanger-v1.2.3.apk</code>) from <a href="https://github.com/ColdP/HyperChanger/releases" target="_blank" rel="noopener">GitHub Releases</a> and install it.</li>
              <li><strong>Enable in your framework</strong>: Open Vector or LSPosed, enable HyperChanger, and <strong>select only the scopes you actually need</strong>.</li>
              <li><strong>Complete onboarding</strong>: Launch the HyperChanger app, verify the environment check, and review and accept the User Agreement, Privacy Policy, and Disclaimer.</li>
              <li><strong>Enable features and restart targets</strong>: Toggle your desired options and use the in-app scope restart control to restart affected processes (Launcher Dock only requires the <code>com.miui.home</code> scope and restarting the launcher; no System Framework hook is needed).</li>
            </ol>
          `,
        },
      },
      {
        id: 'hot-reload',
        title: { zh: '关于进程热重载', en: 'About Process Hot Reload' },
        html: {
          zh: `
            <div class="callout">
              <div class="callout-title">热重载现状说明</div>
              <p>“设置 → 模块安全”中的“进程热重载”开关默认开启，用于在已连接 libxposed API 102+ 框架时查看运行中目标进程并发起手动热重载请求。但<strong>当前模块入口尚未实现重载并重建 Hook 的回调</strong>，因此不能替代常规的应用或设备重启。若请求显示不支持、失败或超时，请查看逐进程结果并按原有提示重启，超时后切勿重复提交。</p>
            </div>
          `,
          en: `
            <div class="callout">
              <div class="callout-title">Current Hot Reload Status</div>
              <p>The Process hot reload switch under Settings -> Module safety is enabled by default to inspect running targets and send manual reload requests on libxposed API 102+ frameworks. However, <strong>module-side hook rebuild callbacks are not yet complete</strong>, so this does not replace standard app or device restarts. Check per-process results on failure or timeout, and avoid resubmitting after a timeout.</p>
            </div>
          `,
        },
      },
    ],
  },
  {
    id: 'scopes',
    groupId: 'guide',
    icon: 'layers',
    title: { zh: '模块作用域速查表', en: 'Module Scopes Reference' },
    description: {
      zh: '完整收录 HyperChanger 官方 scope.list 声明的 58 个作用域，支持按分类筛选与包名即时检索。',
      en: 'Complete searchable directory of all 58 scopes declared in HyperChanger scope.list, grouped by category.',
    },
    sections: [
      {
        id: 'scope-explorer',
        title: { zh: '全部 58 个作用域检索', en: 'Interactive 58-Scope Directory' },
        html: {
          zh: `
            <p>本列表与源码 <code>app/src/main/resources/META-INF/xposed/scope.list</code> 严格一致。部分系统组件并非所有机型均预装，请按实际需要勾选；声明作用域不代表目标应用的所有版本均受支持。</p>
            <div id="scope-explorer-mount"></div>
          `,
          en: `
            <p>This registry matches <code>app/src/main/resources/META-INF/xposed/scope.list</code>. Some packages are absent on specific devices; enable only what you use. A declared scope does not guarantee support for every app version.</p>
            <div id="scope-explorer-mount"></div>
          `,
        },
      },
    ],
  },
  {
    id: 'tutorials',
    groupId: 'tutorials',
    icon: 'tune',
    title: { zh: '使用教程与进阶指南', en: 'Tutorials & Advanced Guides' },
    description: {
      zh: '手把手掌握预设分享、桌面 Dock 与文件夹增强、锁屏自定义字体、本地 OCR 模型、语言包与日志排查。',
      en: 'Step-by-step guides for presets, Launcher Dock & folders, custom lock-screen fonts, local OCR, language packs, and logs.',
    },
    sections: [
      {
        id: 'presets',
        title: { zh: '预设导入、导出与二维码分享', en: 'Presets, Backups & QR Sharing' },
        html: {
          zh: `
            <p>HyperChanger 为不同材质与页面提供独立预设体系，请务必使用对应类型的导入入口：</p>
            <ul>
              <li><strong>通知与控制中心预设</strong>：支持内置与自定义方案，长按预设即可导出为 JSON 或二维码，也可扫描/选择二维码图片导入。</li>
              <li><strong>经典控制中心预设</strong>：内置 4 套经典样式，支持保存自定义配置、JSON 与二维码互通。</li>
              <li><strong>柔光玻璃预设</strong>：支持全局参数预设与单表面跟随全局；导出后可完整复现模糊半径、高光与折射参数。</li>
              <li><strong>清透磨砂材质预设</strong>：同步保存浅/深色三层混色、高光描边（含 45° 斜射光与宽光场）、控制中心表面阴影与背景参数。</li>
              <li><strong>整机模块设置备份（JSON / ZIP）</strong>：在“设置”中选择“仅导出配置（JSON）”或“导出配置和资源（ZIP）”。ZIP 会打包本地设置的图标、智能卡卡面、本地歌词、带壳截图、锁屏素材、导入的时钟字体、负一屏背景与导航材质预览图；导入前可预览配置组并确认覆盖。外部图片引用与景深壁纸包需单独迁移。</li>
            </ul>
          `,
          en: `
            <p>HyperChanger provides dedicated preset systems per surface. Always use the matching import entry for each preset type:</p>
            <ul>
              <li><strong>Notification & Control Center presets</strong>: Built-in and custom presets; long-press to export JSON or QR codes, or import from files and QR images.</li>
              <li><strong>Classic Control Center presets</strong>: Includes 4 built-in styles with custom save, JSON, and QR sharing.</li>
              <li><strong>Soft Glass presets</strong>: Synchronize global or per-surface blur, highlight, and optical values via JSON or QR codes.</li>
              <li><strong>Clear Frost presets</strong>: Synchronize 3-layer blend recipes, highlight strokes (including 45-degree diagonal light and wide light field), surface shadows, and backdrop parameters.</li>
              <li><strong>Full module backup (JSON / ZIP)</strong>: In Settings, choose configuration-only JSON or configuration + resources ZIP. ZIP bundles supported local assets (launcher icons, Smart Card artwork, lyrics, screenshot shells, lock-screen assets, imported clock fonts, App Vault backgrounds, and navigation preview images) with pre-import group previews. External image references and depth-wallpaper packs must be transferred separately.</li>
            </ul>
          `,
        },
      },
      {
        id: 'dock-and-folder',
        title: { zh: '配置 Rust 桌面 Dock 与文件夹增强', en: 'Configuring Rust Launcher Dock & Folders' },
        html: {
          zh: `
            <ol>
              <li>在框架中勾选 <code>com.miui.home</code>（系统桌面）；桌面 Dock 现已不再依赖 <code>system</code>（系统框架）作用域。</li>
              <li>打开 HyperChanger → 桌面设置，开启 Dock，选择纯色、高级材质或柔光玻璃背景，并调整高度、水平/底部边距与圆角。</li>
              <li>修改后重启系统桌面进程即可生效。</li>
              <li>若设备运行兼容的 Rust 桌面 <code>8.01.02.9239</code>，可进一步开启<strong>文件夹增强</strong>：启用 iOS 风格连续圆角背景、全屏背景模糊、竖屏三列每页 9 应用横向翻页，以及纵向滚动上下边缘渐进模糊。</li>
            </ol>
          `,
          en: `
            <ol>
              <li>Enable <code>com.miui.home</code> (System Launcher) in your Xposed manager; the Dock no longer depends on hooking <code>system</code> (System Framework).</li>
              <li>Open HyperChanger -> Launcher, enable the Dock, pick solid color, advanced material, or soft glass, and tune height, margins, and corner radius.</li>
              <li>Restart the System Launcher process for the changes to take effect.</li>
              <li>On compatible Rust Launcher <code>8.01.02.9239</code>, enable <strong>Folder enhancements</strong> for iOS-style continuous-corner backgrounds, full-screen blur, portrait 3-column 9-app horizontal paging, and progressive vertical edge blur.</li>
            </ol>
          `,
        },
      },
      {
        id: 'lockscreen-font-widgets',
        title: { zh: '锁屏时钟字体与 8 格小组件排版', en: 'Custom Lock-Screen Fonts & 8-Slot Widgets' },
        html: {
          zh: `
            <h3>导入自定义 TTF / OTF 时钟字体</h3>
            <p>进入“锁屏 → 时钟字体库”，导入本地 <code>.ttf</code> 或 <code>.otf</code> 字体文件并实时预览。若字体文件较大，可使用内置的<strong>纯数字子集转换</strong>功能精简体积。导入后需要勾选 <code>com.miui.aod</code> 与 <code>com.android.systemui</code>，随后即可在系统“息屏与锁屏编辑器 → 字体”列表中直接选用。</p>
            <h3>编排锁屏小组件</h3>
            <p>支持最多 2 行、共 8 格自由组合（宽版/高版组件占多格），涵盖世界时钟、倒计时、便签、活动圆环、手电筒、天气、电量、日出日落、步数、闹钟、日程与签名图片。你可以开启“跟随时钟底部”、配置点击切换手电筒或铃声模式，并在 iOS 风格通知中心同步展示同一套布局。进入音乐封面或歌词锁屏时，小组件会自动隐退并在退出后恢复。</p>
          `,
          en: `
            <h3>Importing TTF / OTF Clock Fonts</h3>
            <p>Open Lock screen -> Clock font library to import and preview local <code>.ttf</code> or <code>.otf</code> files. Use the built-in <strong>digits-only subset converter</strong> to slim down large fonts. With <code>com.miui.aod</code> and <code>com.android.systemui</code> enabled, imported fonts appear directly inside the system AOD & lock-screen editor font list.</p>
            <h3>Arranging Lock-Screen Widgets</h3>
            <p>Build up to 2 rows and 8 slots (wide/tall widgets span multiple slots) using world clock, countdown, notes, activity rings, flashlight, weather, battery, sunrise/sunset, steps, alarms, schedules, and signature images. Enable follow-clock-bottom, tap-to-toggle flashlight or ringer, and mirror the exact layout in the iOS-style notification center. Widgets hide automatically during music-cover or lyrics lockscreen views.</p>
          `,
        },
      },
      {
        id: 'portal-ocr',
        title: { zh: '传送门本地 OCR 增强配置', en: 'Portal Local OCR Enhancement' },
        html: {
          zh: `
            <p>传送门增强识别基于内置的 <code>Tesseract4Android 4.9.0</code> 本地识别引擎，支持中、日、英三语识别，图像仅在本机进程间处理而不会上传至云端。</p>
            <ol>
              <li>确保框架已勾选 <code>com.miui.contentextension</code>（传送门）作用域。</li>
              <li>在模块内进入“传送门”设置，下载所需的本地 OCR 模型（如日文模型 <code>jpn.traineddata</code>）。</li>
              <li>下载完成后开启增强识别开关并重启传送门进程即可生效；模型支持随时在应用内管理或删除。</li>
            </ol>
          `,
          en: `
            <p>Enhanced text recognition in Portal runs locally via bundled <code>Tesseract4Android 4.9.0</code> for Chinese, Japanese, and English without uploading images to the cloud.</p>
            <ol>
              <li>Enable the <code>com.miui.contentextension</code> (Portal) scope in your Xposed manager.</li>
              <li>Open Portal settings inside HyperChanger and download the required local OCR models (such as <code>jpn.traineddata</code>).</li>
              <li>Turn on Enhanced OCR and restart Portal. Models can be managed or deleted in-app anytime.</li>
            </ol>
          `,
        },
      },
      {
        id: 'language-packs',
        title: { zh: '自定义语言包制作与导入', en: 'Custom Language Packs' },
        html: {
          zh: `
            <p>应用内置简体中文、英文与日文，同时支持参考仓库中的 <code>languages/example.json</code> 制作或修改自定义语言包，并在“设置 → 语言”中直接导入、编辑与导出：</p>
            <div class="code-block">
              <div class="code-block-header"><span>languages/example.json</span><button class="copy-btn" data-copy-target>复制</button></div>
              <pre><code>{
  "meta": {
    "code": "zh-TW",
    "name": "繁體中文（示例）",
    "author": "Community"
  },
  "strings": {
    "app_name": "HyperChanger",
    "nav_home": "首頁",
    "nav_settings": "設定"
  }
}</code></pre>
            </div>
          `,
          en: `
            <p>HyperChanger ships with Simplified Chinese, English, and Japanese, and supports custom JSON language packs based on <code>languages/example.json</code> that can be imported, edited, and exported in-app:</p>
            <div class="code-block">
              <div class="code-block-header"><span>languages/example.json</span><button class="copy-btn" data-copy-target>Copy</button></div>
              <pre><code>{
  "meta": {
    "code": "zh-TW",
    "name": "Traditional Chinese (Sample)",
    "author": "Community"
  },
  "strings": {
    "app_name": "HyperChanger",
    "nav_home": "Home",
    "nav_settings": "Settings"
  }
}</code></pre>
            </div>
          `,
        },
      },
      {
        id: 'safety-and-logs',
        title: { zh: '模块安全、日志导出与隐私脱敏', en: 'Module Safety, Log Export & Redaction' },
        html: {
          zh: `
            <p>在“设置 → 模块安全”中，你可以使用模块总开关与按功能分区的安全停用策略，在排查冲突时无需卸载即可快速隔离问题。提交 Issue 前，请按以下流程导出诊断包：</p>
            <ol>
              <li>在“模块安全”中调整日志级别，复现问题。</li>
              <li>点击导出日志 ZIP，压缩包会自动包含 <code>environment.txt</code>（记录设备型号、系统版本、框架名称/版本及已勾选作用域的应用版本）。</li>
              <li><strong>分享前务必检查并脱敏</strong>：日志中可能包含通知文本、媒体记录、包名或个人信息，公开提交前请先人工核对并删除敏感内容。</li>
            </ol>
          `,
          en: `
            <p>Under Settings -> Module safety, you can use the master switch and per-section safety disable policy to isolate conflicts without uninstalling. Before filing an issue:</p>
            <ol>
              <li>Set the log level under Module safety and reproduce the issue.</li>
              <li>Export the diagnostic log ZIP, which automatically bundles <code>environment.txt</code> (device model, OS build, framework name/version, and app versions for enabled scopes).</li>
              <li><strong>Always redact before sharing</strong>: Logs may contain notification text, media metadata, or personal data. Review and strip sensitive lines before posting publicly.</li>
            </ol>
          `,
        },
      },
    ],
  },
  {
    id: 'faq',
    groupId: 'support',
    icon: 'help',
    title: { zh: '常见问题 Q&A 与故障排除', en: 'FAQ & Troubleshooting' },
    description: {
      zh: '汇总安装、作用域、桌面 Dock、iOS 通知中心、框架连接、热重载、崩溃恢复与预设导入的高频解答。',
      en: 'Answers to common questions covering installation, scopes, Dock, iOS shade, framework detection, crashes, and presets.',
    },
    sections: [
      {
        id: 'faq-list',
        title: { zh: '高频问题速查', en: 'Frequently Asked Questions' },
        html: {
          zh: `
            <details class="faq-item" open>
              <summary>修改设置后没有生效怎么办？</summary>
              <div class="faq-answer">请依次检查：① 对应功能的总开关与子开关是否打开；② Vector / LSPosed 中是否已勾选该功能所需的全部作用域（部分功能如解锁经典控制中心需要同时勾选两个作用域）；③ 目标应用版本是否在适配范围内；④ 按应用提示手动重启对应目标进程。</div>
            </details>
            <details class="faq-item">
              <summary>开启桌面 Dock 后不显示？</summary>
              <div class="faq-answer">请确认已勾选 <code>com.miui.home</code>（系统桌面）、设备运行兼容的 HyperOS 4 Rust 桌面，并在开启 Dock 后重启系统桌面进程。桌面 Dock 已不再依赖 <code>system</code>（系统框架）Hook。</div>
            </details>
            <details class="faq-item">
              <summary>iOS 风格通知中心没有壁纸背景？</summary>
              <div class="faq-answer">请检查 iOS 通知中心的壁纸来源设置。当前该功能<strong>暂不支持动态壁纸</strong>，请切换为静态锁屏壁纸或选择“不显示壁纸”模式。</div>
            </details>
            <details class="faq-item">
              <summary>首页提示框架未连接，或点击框架卡片无法打开管理器？</summary>
              <div class="faq-answer">请先确认 Vector / LSPosed 正常运行且已勾选启用 HyperChanger。框架身份由活跃的 <code>libxposed</code> 服务提供，离线识别寄生管理器可能需要 Root 权限。若无法自动拉起，请从系统通知栏或已有桌面快捷方式手动打开管理器。</div>
            </details>
            <details class="faq-item">
              <summary>为什么“进程热重载”不可用或提示失败/超时？</summary>
              <div class="faq-answer">进程热重载需要已连接 libxposed API 102 及以上且具备相应能力的框架，同时当前模块侧尚未完成重载重建 Hook 的回调支持，因此它不能替代常规重启。请在逐进程结果中查看状态，并继续按应用提示手动重启目标应用或设备；超时后请勿短时间内重复提交。</div>
            </details>
            <details class="faq-item">
              <summary>系统界面（SystemUI）反复崩溃或无法进入桌面如何自救？</summary>
              <div class="faq-answer">立即进入 Vector / LSPosed 停用 HyperChanger，或在 Recovery / 安全模式中禁用模块。恢复正常后，利用“设置 → 模块安全”中的分区安全停用策略，逐项排查具体引发冲突的设置项或与其他 Xposed 模块的冲突。</div>
            </details>
            <details class="faq-item">
              <summary>如何在系统设置中切换回旧版经典控制中心？</summary>
              <div class="faq-answer">经典控制中心优化默认关闭。如需在系统设置里切回旧版样式，必须先在 HyperChanger 中开启“解锁旧版控制中心样式”，并确保同时勾选 <code>com.android.systemui</code>（系统界面）与 <code>com.android.settings</code>（设置）两个作用域。</div>
            </details>
            <details class="faq-item">
              <summary>为什么某些第三方应用的底部导航在更新后错位或失效？</summary>
              <div class="faq-answer">应用底部导航基于具体版本结构适配（例如招商银行 14.4.6、美团 12.68.202、美团外卖 8.85.1）。目标应用更新后布局类名可能变化，可先在导航设置中暂时停用该应用适配，并附带目标应用版本号向仓库反馈。</div>
            </details>
            <details class="faq-item">
              <summary>导入预设失败或二维码无法识别？</summary>
              <div class="faq-answer">通知/控制中心、经典控制中心、柔光玻璃、清透磨砂与整机设置各自拥有独立的预设格式。请确认导入入口与预设类型匹配、导出版本兼容，且 JSON 文件或二维码图片未被压缩损坏。</div>
            </details>
            <details class="faq-item">
              <summary>HyperOS 1 / 2 / 3 或其他品牌 Android 系统能用吗？</summary>
              <div class="faq-answer">不支持。虽然安装包声明 <code>minSdk 35</code>，但 Hook 目标深度绑定小米 HyperOS 4（Android 17）。非 HyperOS 系统启动会直接退出，非 HyperOS 4 会弹出风险警告，强行启用极易引发崩溃。</div>
            </details>
          `,
          en: `
            <details class="faq-item" open>
              <summary>My changes did not take effect. What should I check?</summary>
              <div class="faq-answer">Verify: (1) both the section toggle and specific option are enabled; (2) all required scopes are selected in Vector / LSPosed (features like Classic Control Center require two scopes); (3) the target app version is compatible; and (4) you manually restarted the affected process as prompted.</div>
            </details>
            <details class="faq-item">
              <summary>The Launcher Dock does not appear after enabling it.</summary>
              <div class="faq-answer">Confirm <code>com.miui.home</code> (System Launcher) is selected, verify you are running a compatible HyperOS 4 Rust launcher, and restart the launcher process. The Dock no longer depends on hooking <code>system</code> (System Framework).</div>
            </details>
            <details class="faq-item">
              <summary>The iOS-style notification center shows no wallpaper.</summary>
              <div class="faq-answer">Check the wallpaper source setting. Live wallpapers are currently unsupported; switch to a static lock-screen wallpaper or choose the no-wallpaper mode.</div>
            </details>
            <details class="faq-item">
              <summary>Home shows framework disconnected, or tapping the card does not open the manager.</summary>
              <div class="faq-answer">Make sure Vector / LSPosed is active and HyperChanger is enabled. Offline detection of parasitic managers may require root. If detection fails, open the manager from its persistent notification or shortcut.</div>
            </details>
            <details class="faq-item">
              <summary>Why does Process hot reload fail, time out, or show unavailable?</summary>
              <div class="faq-answer">Hot reload requests require a connected libxposed API 102+ framework with reload support, and module-side hook rebuild callbacks are not yet complete. Continue using normal app/device restarts and avoid resubmitting immediately after a timeout.</div>
            </details>
            <details class="faq-item">
              <summary>How do I recover if System UI repeatedly crashes?</summary>
              <div class="faq-answer">Disable HyperChanger in Vector / LSPosed or via Recovery. Once restored, use Settings -> Module safety per-section disable controls to isolate the conflicting option or third-party module.</div>
            </details>
            <details class="faq-item">
              <summary>How do I switch back to the Classic Control Center in System Settings?</summary>
              <div class="faq-answer">Classic Control Center optimization is off by default. Enable "Unlock legacy Control Center style" in HyperChanger and select both <code>com.android.systemui</code> and <code>com.android.settings</code> scopes.</div>
            </details>
            <details class="faq-item">
              <summary>Why did an app's custom bottom navigation break after an app update?</summary>
              <div class="faq-answer">App navigation hooks target specific app baselines (such as CMB 14.4.6, Meituan 12.68.202, and Meituan Waimai 8.85.1). Temporarily disable adaptation for that app in HyperChanger and report the new app version on GitHub.</div>
            </details>
            <details class="faq-item">
              <summary>Preset import fails or QR code cannot be parsed.</summary>
              <div class="faq-answer">Notification/Control Center, Classic Control Center, Soft Glass, Clear Frost, and full module backups use separate schemas. Verify you are using the matching import entry and that the file or QR image is intact.</div>
            </details>
            <details class="faq-item">
              <summary>Are HyperOS 1–3 or other Android ROMs supported?</summary>
              <div class="faq-answer">No. Although <code>minSdk 35</code> allows installation, hooks specifically target Xiaomi HyperOS 4 (Android 17). Non-HyperOS ROMs exit on launch and older HyperOS versions display a compatibility warning.</div>
            </details>
          `,
        },
      },
      {
        id: 'community-and-issues',
        title: { zh: '问题反馈与社区交流', en: 'Issue Reporting & Community' },
        html: {
          zh: `
            <div class="callout callout--warn">
              <div class="callout-title">NO LOG, NO FIX</div>
              <p>提交 Bug 报告时请务必提供：设备型号、Android / HyperOS 版本、HyperChanger 与 Vector / LSPosed 版本、目标应用版本、已启用作用域、清晰复现步骤，以及从“设置 → 模块安全”导出的日志 ZIP 或相关 Logcat（请先脱敏）。无日志、无复现步骤的一句话 Issue 将直接关闭。</p>
            </div>
            <ul>
              <li>GitHub 仓库与 Issue：<a href="https://github.com/ColdP/HyperChanger/issues" target="_blank" rel="noopener">github.com/ColdP/HyperChanger/issues</a></li>
              <li>Telegram 交流群组：<a href="https://t.me/HyperChanger" target="_blank" rel="noopener">t.me/HyperChanger</a></li>
              <li>QQ 交流群：<code>429188055</code>（<a href="https://qm.qq.com/q/rQhbQbiYLe" target="_blank" rel="noopener">点击加群</a>）</li>
            </ul>
          `,
          en: `
            <div class="callout callout--warn">
              <div class="callout-title">NO LOG, NO FIX</div>
              <p>When reporting bugs, always include device model, Android / HyperOS build, HyperChanger and Vector / LSPosed versions, target app version, enabled scopes, reproduction steps, and a redacted diagnostic log ZIP (Settings -> Module safety) or Logcat. One-line issues without logs or repro steps will be closed.</p>
            </div>
            <ul>
              <li>GitHub Issues: <a href="https://github.com/ColdP/HyperChanger/issues" target="_blank" rel="noopener">github.com/ColdP/HyperChanger/issues</a></li>
              <li>Telegram Group: <a href="https://t.me/HyperChanger" target="_blank" rel="noopener">t.me/HyperChanger</a></li>
              <li>QQ Group: <code>429188055</code> (<a href="https://qm.qq.com/q/rQhbQbiYLe" target="_blank" rel="noopener">Join link</a>)</li>
            </ul>
          `,
        },
      },
    ],
  },
];
