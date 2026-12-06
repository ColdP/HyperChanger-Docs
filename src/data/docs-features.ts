import type { DocPage } from '../types';

export const FEATURE_DOCS: DocPage[] = [
  {
    id: 'features-systemui',
    groupId: 'features',
    icon: 'controlCenter',
    title: { zh: '系统界面、控制中心与锁屏', en: 'System UI, Control Center & Lock Screen' },
    description: {
      zh: '作用域：com.android.systemui、miui.systemui.plugin、com.miui.aod、com.miui.miwallpaper、com.autonavi.minimap',
      en: 'Scopes: com.android.systemui, miui.systemui.plugin, com.miui.aod, com.miui.miwallpaper, com.autonavi.minimap',
    },
    sections: [
      {
        id: 'notifications-cc',
        title: { zh: '通知中心、控制中心与音量面板', en: 'Notifications, Control Center & Volume Panel' },
        html: {
          zh: `
            <p>所需作用域：<code>com.android.systemui</code>、<code>miui.systemui.plugin</code>（切换经典控制中心样式时需额外勾选 <code>com.android.settings</code>）。</p>
            <ul>
              <li><strong>材质与背景独立调节</strong>：分别配置通知中心与控制中心背景，以及普通通知、媒体通知、焦点通知的材质、模糊半径、透明度与圆角。</li>
              <li><strong>清透磨砂材质参数</strong>：在经典清透磨砂模式下提供浅/深色内置混色预设与自定义三层混色、通知/控制中心分开配置、高光描边（多尺寸、45° 斜射光源、宽光场与高阶自定义）、表面阴影与背景缩放/取色，且互不干扰柔光玻璃模式。</li>
              <li><strong>经典控制中心优化</strong>：面向旧版下拉面板（默认关闭），支持柔光玻璃与清透磨砂材质、自定义磁贴网格、卡片样式、亮度与音量滑块及顶栏快捷按钮。</li>
              <li><strong>iOS 风格通知中心</strong>：圆角壁纸面板、锁屏时钟与景深效果，可选隐藏清除按钮、同步显示已启用的锁屏小组件与左右快捷按钮；优化展开收起性能与壁纸模糊过渡（暂不支持动态壁纸）。</li>
              <li><strong>新式控制中心高级布局</strong>：支持竖屏与横屏独立布局、磁贴圆角平滑度、小磁贴自动补位、大封面自动取色媒体卡片、多页垂直分页与侧边指示条、专注模式卡片、<strong>快捷连接卡片</strong>（集成 Wi-Fi / 移动数据 / 蓝牙 / 热点）以及可展开的<strong>分组磁贴</strong>。顶部按钮支持移至底部并分别保存缩放、圆角与间距。</li>
              <li><strong>顶栏与音量面板</strong>：自定义控制中心顶部样式（系统默认、大时钟或信号状态栏）、红“1”、双卡镂空/描边标签、独立电池百分比位置，以及音量面板模糊、玻璃强度、圆角与滑块尺寸。</li>
            </ul>
          `,
          en: `
            <p>Required scopes: <code>com.android.systemui</code>, <code>miui.systemui.plugin</code> (add <code>com.android.settings</code> when unlocking legacy Control Center style).</p>
            <ul>
              <li><strong>Independent surfaces</strong>: Configure notification shade and Control Center backdrops separately, plus materials, blur, opacity, and corners for regular, media, and focus notifications.</li>
              <li><strong>Clear Frost material tuning</strong>: Configure light/dark presets or custom 3-layer blends, separate shade/Control Center profiles, highlight strokes (multiple sizes, 45-degree diagonal light, wide light field), surface shadows, and backdrop blur/tint without affecting Soft Glass mode.</li>
              <li><strong>Classic Control Center optimization</strong>: Off by default. Adds Soft Glass and Clear Frost support, custom tile grids, card styles, brightness/volume sliders, and top-bar shortcuts to the legacy panel.</li>
              <li><strong>iOS-style notification center</strong>: Rounded wallpaper panel, lock-screen clock, depth effects, mirrored lock-screen widgets and shortcuts, and smoother transitions (live wallpapers unsupported).</li>
              <li><strong>Modern Control Center layouts</strong>: Separate portrait and landscape layouts, corner smoothing, auto small-tile fill, adaptive-color large media covers, vertical multi-page paging, Focus Mode cards, the <strong>Quick Connect</strong> multi-toggle card, and expandable <strong>tile groups</strong>. Top buttons can be relocated to the bottom with independent geometry.</li>
              <li><strong>Header & volume panel</strong>: Customize header mode (default, large clock, or signal bar), red "1", hollow/outlined dual-SIM labels, independent battery percentage placement, and volume-panel blur, glass strength, corners, and slider size.</li>
            </ul>
          `,
        },
      },
      {
        id: 'super-island-statusbar',
        title: { zh: '超级岛、状态栏与手势提示条', en: 'Super Island, Status Bar & Gesture Handle' },
        html: {
          zh: `
            <p>所需作用域：<code>com.android.systemui</code>（配合焦点通知与快传接入需 <code>com.xiaomi.xmsf</code> / <code>com.google.android.gms</code>）。</p>
            <ul>
              <li><strong>超级岛外观</strong>：调整超级岛宽度、大小岛间距、收起状态平滑轮廓与背景材质；展开态支持独立柔光玻璃参数或跟随全局。</li>
              <li><strong>白名单与生态联动</strong>：解除部分焦点通知与超级岛白名单限制，支持将 Google Quick Share（快传）接入小米超级岛，并提供普通/焦点/媒体通知模拟器。</li>
              <li><strong>状态栏增强</strong>：自定义状态栏秒数、双排移动信号、网络类型文本、图标显隐/缩放/间距；支持<strong>时钟右侧图标布局</strong>（将勿扰、闹钟、网速、蓝牙等移至时钟右侧），专注模式下可用当前模式图标替换勿扰图标。</li>
              <li><strong>全局手势提示条</strong>：自由调节底部手势条样式与尺寸。</li>
            </ul>
          `,
          en: `
            <p>Required scope: <code>com.android.systemui</code> (add <code>com.xiaomi.xmsf</code> / <code>com.google.android.gms</code> for whitelist and Quick Share integration).</p>
            <ul>
              <li><strong>Super Island geometry & glass</strong>: Tune width, large-small island spacing, collapsed contour smoothing, and background materials, plus independent or global soft-glass settings for expanded islands.</li>
              <li><strong>Whitelist & Quick Share</strong>: Relax selected focus-notification and Super Island whitelists, integrate Quick Share with Super Island, and test with built-in notification simulators.</li>
              <li><strong>Status bar layout</strong>: Enable status-bar seconds, stacked mobile signals, network-type labels, and right-of-clock icon layout (DND, alarm, network speed, Bluetooth) with Focus Mode icon replacement.</li>
              <li><strong>Global gesture handle</strong>: Customize gesture indicator style and dimensions.</li>
            </ul>
          `,
        },
      },
      {
        id: 'lockscreen-music-wallpaper',
        title: { zh: '锁屏、音乐锁屏、息屏与壁纸', en: 'Lock Screen, Music, AOD & Wallpapers' },
        html: {
          zh: `
            <p>所需作用域：<code>com.android.systemui</code>、<code>com.miui.aod</code>、<code>com.miui.miwallpaper</code>、<code>com.android.thememanager</code>（高德导航胶囊联动需 <code>com.autonavi.minimap</code>）。</p>
            <ul>
              <li><strong>时钟与字体</strong>：自定义锁屏时钟位置、景深效果与“时钟避让”（大数字随壁纸主体自适应拉伸）；在时钟字体库导入本地 TTF/OTF 字体并支持转纯数字字体。</li>
              <li><strong>锁屏元素与小组件</strong>：自定义充电文本、底部文本、左右快捷方式、手势提示线（材质、宽高、偏移与解锁动画）、指纹图标、密码键盘、人脸解锁岛与高德导航胶囊。锁屏小组件支持两行 8 格自由组合（世界时钟、倒计时、便签、活动圆环、手电筒、天气、电量、日出日落、步数、闹钟、日程、签名图片）。</li>
              <li><strong>音乐锁屏</strong>：支持封面、迷你播放器、全屏歌词与简略歌词；黑胶唱片封面支持旋转动画、唱臂唱头、自定义配色与保留壁纸模糊，并内置本地歌词库管理。</li>
              <li><strong>壁纸与主题兼容</strong>：配置趣味光栅动态壁纸、导出桌面与锁屏壁纸、导入管理 HyperChanger 景深壁纸包；应用全局主题后保留柔光玻璃效果，并解除息屏时钟玻璃/叠加材质的 OTA 转换限制。</li>
            </ul>
          `,
          en: `
            <p>Required scopes: <code>com.android.systemui</code>, <code>com.miui.aod</code>, <code>com.miui.miwallpaper</code>, <code>com.android.thememanager</code> (plus <code>com.autonavi.minimap</code> for AMap capsule).</p>
            <ul>
              <li><strong>Clock & custom fonts</strong>: Adjust horizontal position, depth, and "Clock Avoidance" adaptive digit stretching; import local TTF/OTF fonts or convert them to digits-only fonts for the AOD and lock-screen editors.</li>
              <li><strong>Lock-screen elements & widgets</strong>: Customize charging text, bottom text/shortcuts, gesture line, fingerprint icon, PIN entry, face-unlock island, and AMap navigation capsule. Arrange up to 2 rows / 8 slots of lock-screen widgets.</li>
              <li><strong>Music lock screen</strong>: Full/compact lyrics, mini player, and rotating vinyl cover with tonearm, custom colors, wallpaper blur retention, and a local lyrics manager.</li>
              <li><strong>Wallpapers & themes</strong>: Raster live wallpapers, wallpaper export, depth-wallpaper packs, preserving soft glass after global themes, and lifting AOD glass/overlay OTA limits.</li>
            </ul>
          `,
        },
      },
    ],
  },
  {
    id: 'features-launcher',
    groupId: 'features',
    icon: 'homeScreen',
    title: { zh: '系统框架、桌面与负一屏', en: 'System Framework, Launcher & App Vault' },
    description: {
      zh: '作用域：system、com.miui.home、com.miui.personalassistant',
      en: 'Scopes: system, com.miui.home, com.miui.personalassistant',
    },
    sections: [
      {
        id: 'launcher-dock-folder',
        title: { zh: 'HyperOS 4 Rust 桌面与 Dock', en: 'HyperOS 4 Rust Launcher & Dock' },
        html: {
          zh: `
            <p>所需作用域：<code>com.miui.home</code>（桌面 Dock 已不再依赖 <code>system</code> 系统框架作用域）。</p>
            <ul>
              <li><strong>自定义 Dock</strong>：为兼容的 HyperOS 4 Rust 桌面添加 Dock，支持纯色、高级材质、柔光玻璃与入场动画；可独立调节高度、水平/底部边距、圆角、颜色、透明度、模糊与光学参数（或跟随全局/系统默认），并支持 Dock 图标垂直偏移。</li>
              <li><strong>文件夹增强（适配 Rust 桌面 <code>8.01.02.9239</code>）</strong>：iOS 风格文件夹背景（跟随桌面材质，可调连续圆角、背景缩放与全屏模糊）、竖屏三列每页 9 应用左右整页翻页，以及纵向滚动时的上下边缘渐进模糊。</li>
              <li><strong>桌面图标与动画</strong>：支持应用图标包、逐应用替换与本地图片导入（调整裁剪形状、圆角、底色与描边，应用到桌面需 Root）；自定义应用打开/关闭弹簧动画曲线，预览、保存并分享预设，精细调节阻尼、响应时长、过渡倾角与圆角补偿。</li>
              <li><strong>小部件与最近任务</strong>：解除 HyperOS 小部件白名单限制，允许安卓小部件参与堆叠并解锁柔光玻璃背景；支持隐藏最近任务清除按钮（可选保留或移除点击功能）。</li>
            </ul>
          `,
          en: `
            <p>Required scope: <code>com.miui.home</code> (Launcher Dock no longer depends on the <code>system</code> System Framework scope).</p>
            <ul>
              <li><strong>Custom Dock</strong>: Adds a Dock to compatible HyperOS 4 Rust launchers with solid, advanced-material, or soft-glass surfaces, entrance animations, full margin/corner/blur/optics tuning, and vertical icon offset.</li>
              <li><strong>Folder enhancements (Rust Launcher <code>8.01.02.9239</code>)</strong>: iOS-style folder backdrop with continuous corners and full-screen blur, portrait 3-column 9-app horizontal paging, and progressive vertical edge blur.</li>
              <li><strong>Icons & spring animations</strong>: Icon packs, per-app icon overrides, and image imports (Root required to apply); custom open/close spring curves with live preview, preset sharing, damping, response time, transition tilt, and corner compensation.</li>
              <li><strong>Widgets & recents</strong>: Lift widget whitelist limits, enable Android widget stacking and soft-glass backgrounds, and optionally hide the recents clear button.</li>
            </ul>
          `,
        },
      },
      {
        id: 'app-vault',
        title: { zh: '智能助理（负一屏）', en: 'Personal Assistant (App Vault)' },
        html: {
          zh: `
            <p>所需作用域：<code>com.miui.personalassistant</code>。</p>
            <ul>
              <li>支持默认、跟随桌面或自定义负一屏背景，可完全移除或自由调节壁纸模糊强度。</li>
              <li>独立配置负一屏小部件柔光玻璃参数，并配合系统桌面实现小部件目录合并。</li>
            </ul>
          `,
          en: `
            <p>Required scope: <code>com.miui.personalassistant</code>.</p>
            <ul>
              <li>Choose default, home-screen, or custom App Vault backgrounds, with removable or adjustable wallpaper blur.</li>
              <li>Configure soft-glass widget surfaces independently and merge local widget catalogues.</li>
            </ul>
          `,
        },
      },
      {
        id: 'system-framework',
        title: { zh: '系统框架增强选项', en: 'System Framework Enhancements' },
        html: {
          zh: `
            <p>所需作用域：<code>system</code>。</p>
            <ul>
              <li><strong>自由窗口增强</strong>：开启多小窗、强制小窗、记住小窗状态与位置，以及贴边小窗保持后台活动。</li>
              <li><strong>交互与系统行为</strong>：音量即时调节、移除高音量安全提示、强制深色模式、使用原生应用安装器，以及关闭每 72 小时强制输入锁屏密码。</li>
            </ul>
          `,
          en: `
            <p>Required scope: <code>system</code>.</p>
            <ul>
              <li><strong>Freeform window controls</strong>: Multiple and forced freeform windows, remembered window state/position, and background activity for edge-docked windows.</li>
              <li><strong>System behavior</strong>: Immediate volume adjustment, removal of high-volume warnings, forced dark mode, native package installer, and disabling mandatory 72-hour PIN re-entry.</li>
            </ul>
          `,
        },
      },
    ],
  },
  {
    id: 'features-settings',
    groupId: 'features',
    icon: 'settings',
    title: { zh: '系统设置、背屏与系统更新', en: 'Settings, Rear Screen & System Updater' },
    description: {
      zh: '作用域：com.android.settings、com.xiaomi.misettings、com.xiaomi.subscreencenter、com.android.thememanager、com.android.updater、com.miui.misound、com.netease.cloudmusic',
      en: 'Scopes: com.android.settings, com.xiaomi.misettings, com.xiaomi.subscreencenter, com.android.thememanager, com.android.updater, com.miui.misound, com.netease.cloudmusic',
    },
    sections: [
      {
        id: 'settings-ui',
        title: { zh: '系统设置外观与扩展', en: 'Settings Appearance & Extensions' },
        html: {
          zh: `
            <p>所需作用域：<code>com.android.settings</code>、<code>com.xiaomi.misettings</code>、<code>com.miui.misound</code>。</p>
            <ul>
              <li><strong>首页布局与材质</strong>：开启设置首页双栏模式（自定义左右比例、仅横屏双栏、强制解锁设置横屏）、标题栏渐变模糊，以及高级材质悬浮搜索框（可调尺寸、图标/文字缩放与材质参数）。</li>
              <li><strong>我的设备卡片</strong>：自定义背景、设备卡片（含 ColorOS 风格、样式 4、独立设备详情页与 Monet 存储进度条）、LOGO、机型图片与硬件参数；支持浏览本地与云端设备参数预设库。</li>
              <li><strong>入口与系统选项</strong>：自定义入口图标/文案/模块快捷入口、首页行间距与缩放；解锁更多自动锁屏与刷新率档位、显示 Google 服务入口及已保存 Wi-Fi 密码；在兼容设备上解锁 BOSE 调音方案并自定义音效徽标（仅开放系统方案，不保证音质提升）。</li>
            </ul>
          `,
          en: `
            <p>Required scopes: <code>com.android.settings</code>, <code>com.xiaomi.misettings</code>, <code>com.miui.misound</code>.</p>
            <ul>
              <li><strong>Home layout & blur</strong>: Dual-pane home (custom split ratio, landscape-only option, forced landscape unlock), gradient title-bar blur, and an advanced-material floating search bar.</li>
              <li><strong>My Device cards</strong>: Custom backgrounds, ColorOS / Style 4 cards, separated device details, Monet storage bars, custom logos/specs, and a local + cloud device-profile preset library.</li>
              <li><strong>Entries & unlocks</strong>: Customize entry icons/labels/spacing, unlock extra auto-lock and refresh-rate steps, expose Google services and saved Wi-Fi passwords, and unlock BOSE tuning profiles and sound badges on compatible devices.</li>
            </ul>
          `,
        },
      },
      {
        id: 'rear-screen',
        title: { zh: '背屏中心与背屏媒体', en: 'Rear-Screen Center & Media' },
        html: {
          zh: `
            <p>所需作用域：<code>com.xiaomi.subscreencenter</code>（壁纸上限需 <code>com.android.thememanager</code>；网易云迷你播放器需 <code>com.netease.cloudmusic</code>；带壳截图需 <code>com.miui.screenshot</code>）。</p>
            <ul>
              <li><strong>背屏应用与 AI</strong>：解锁部分背屏 AI 功能，管理导入的自定义背屏应用，选择背屏音乐控件可用应用，支持从背屏右侧向左滑动启动指定应用及强制允许所有 Activity 在背屏打开。</li>
              <li><strong>背屏壁纸与网易云投放</strong>：自定义背屏壁纸数量上限并修复主题授权冲突；在背屏显示屏 1 投放网易云音乐原生迷你播放器（适配 <code>9.5.37</code>，需解锁后使用）。</li>
              <li><strong>背屏带壳截图</strong>：自定义截屏应用的背屏聚焦版与完整版截图壳，支持图片/ZIP 导入、预览、命名保存与 PNG 导出。</li>
            </ul>
          `,
          en: `
            <p>Required scope: <code>com.xiaomi.subscreencenter</code> (add <code>com.android.thememanager</code> for wallpaper limits, <code>com.netease.cloudmusic</code> for mini player, <code>com.miui.screenshot</code> for shells).</p>
            <ul>
              <li><strong>Rear apps & AI</strong>: Unlock selected rear-screen AI capabilities, manage custom rear apps, swipe left from the right edge to launch a chosen app, and optionally allow all Activities on the rear display.</li>
              <li><strong>Wallpapers & NetEase Cloud Music</strong>: Raise rear wallpaper limits, fix theme authorization conflicts, and cast the native NetEase Cloud Music mini player (baseline <code>9.5.37</code>) to rear display 1.</li>
              <li><strong>Screenshot shells</strong>: Customize focus and full rear-screen shells in the Screenshot app with image/ZIP import, preview, and PNG export.</li>
            </ul>
          `,
        },
      },
      {
        id: 'system-updater',
        title: { zh: '系统更新管理与界面定制', en: 'System Updater Controls & Themes' },
        html: {
          zh: `
            <p>所需作用域：<code>com.android.updater</code>。</p>
            <ul>
              <li>禁用系统更新检查、移除部分 OTA 限制，并自定义显示的系统与 SOTA 版本号。</li>
              <li>提供 ColorOS、iOS 与 One UI 更新界面风格，可自定义背景、品牌标识、版本信息、更新说明卡片、按钮、下载进度条，并单独开启标题栏渐变模糊。</li>
            </ul>
          `,
          en: `
            <p>Required scope: <code>com.android.updater</code>.</p>
            <ul>
              <li>Disable system updates, remove selected OTA restrictions, and customize displayed OS and SOTA version labels.</li>
              <li>Theme the updater UI in ColorOS, iOS, or One UI style with custom backgrounds, logos, cards, buttons, progress bars, and title-bar gradient blur.</li>
            </ul>
          `,
        },
      },
    ],
  },
  {
    id: 'features-media',
    groupId: 'features',
    icon: 'camera',
    title: { zh: '相机、相册、小爱与输入法', en: 'Camera, Gallery, Super XiaoAi & IME' },
    description: {
      zh: '作用域：com.android.camera、com.miui.gallery、com.hyper.gallery.plugin、com.miui.mediaeditor、com.miui.voiceassist、com.xiaomi.type、com.miui.phrase',
      en: 'Scopes: com.android.camera, com.miui.gallery, com.hyper.gallery.plugin, com.miui.mediaeditor, com.miui.voiceassist, com.xiaomi.type, com.miui.phrase',
    },
    sections: [
      {
        id: 'camera-gallery',
        title: { zh: '相机 6.8 与相册编辑', en: 'Camera 6.8 & Gallery Editor' },
        html: {
          zh: `
            <p>所需作用域：<code>com.android.camera</code>、<code>com.miui.gallery</code>、<code>com.hyper.gallery.plugin</code>、<code>com.miui.mediaeditor</code>。</p>
            <ul>
              <li><strong>相机功能解锁</strong>：适配相机 6.8，支持 Leica LCC UI、Xiaomi 18 系列功能解锁、去除机型限制、“一瞬”模式，以及按设备预设库或自定义配置原生焦段。</li>
              <li><strong>水印与快门声</strong>：自定义水印品牌/机型与特殊尾缀、照片与视频水印库（支持 ZIP 导入导出、解锁全部水印及去除前摄限制）；自定义快门声支持本地音频导入与在线预设试听下载。</li>
              <li><strong>相册编辑</strong>：解锁部分相册编辑水印与 Xiaomi 18 系列编辑工具（实际效果取决于相册与媒体编辑器版本）。</li>
            </ul>
          `,
          en: `
            <p>Required scopes: <code>com.android.camera</code>, <code>com.miui.gallery</code>, <code>com.hyper.gallery.plugin</code>, <code>com.miui.mediaeditor</code>.</p>
            <ul>
              <li><strong>Camera unlocks</strong>: Compatible with Camera 6.8 for Leica LCC UI, Xiaomi 18-series unlocks, model-restriction removal, instant modes, and native focal lengths via presets or custom values.</li>
              <li><strong>Watermarks & shutter sounds</strong>: Customize brand/model text and suffixes, manage photo/video watermark libraries (ZIP import/export, unlock all, lift front-camera limits), and import local or online shutter sounds.</li>
              <li><strong>Gallery editor</strong>: Unlock selected editing watermarks and Xiaomi 18-series editor features depending on installed Gallery/Media Editor versions.</li>
            </ul>
          `,
        },
      },
      {
        id: 'xiaoai-ime',
        title: { zh: '超级小爱与输入法', en: 'Super XiaoAi & Input Method' },
        html: {
          zh: `
            <p>所需作用域：<code>com.miui.voiceassist</code>、<code>com.xiaomi.type</code>、<code>com.miui.phrase</code>。</p>
            <ul>
              <li><strong>超级小爱悬浮框</strong>：为悬浮输入框添加柔光玻璃材质，支持独立调整材质参数。</li>
              <li><strong>超级小爱输入法</strong>：移除部分黑名单、剪贴板、AI 与语音安全限制，并自定义键盘玻璃外观、配色、圆角、透明度与模糊半径。</li>
            </ul>
          `,
          en: `
            <p>Required scopes: <code>com.miui.voiceassist</code>, <code>com.xiaomi.type</code>, <code>com.miui.phrase</code>.</p>
            <ul>
              <li><strong>Super XiaoAi floating input</strong>: Apply soft-glass material with independent parameter tuning.</li>
              <li><strong>Super XiaoAi Input Method</strong>: Remove selected blacklist, clipboard, AI, and voice safety restrictions, and tune keyboard glass color, corners, opacity, and blur.</li>
            </ul>
          `,
        },
      },
    ],
  },
  {
    id: 'features-tools',
    groupId: 'features',
    icon: 'security',
    title: { zh: '系统工具、互联与实验性功能', en: 'System Tools, Connectivity & Experimental' },
    description: {
      zh: '作用域：拨号、传送门、手机管家、智能卡、录屏、截屏、互传、GMS、Joyose 及实验性隐私/云控作用域',
      en: 'Scopes: Dialer, Portal, Security, Smart Card, Recorder, Screenshot, MiShare, GMS, Joyose, and experimental scopes',
    },
    sections: [
      {
        id: 'dialer-portal-sidebar',
        title: { zh: '拨号盘、传送门与侧边栏/电池', en: 'Dialer, Portal, Sidebar & Battery' },
        html: {
          zh: `
            <ul>
              <li><strong>拨号盘（<code>com.android.contacts</code>）</strong>：自定义背景模糊、不透明度、边框宽度与透明度以及圆角偏移。</li>
              <li><strong>传送门（<code>com.miui.contentextension</code>）</strong>：自定义柔光玻璃材质、圆角、展开高度、悬浮态尺寸、去除全屏半透明遮罩、常驻开发者模式，以及基于本地 Tesseract OCR 的中日英文本识别增强。</li>
              <li><strong>侧边栏与电池（<code>com.miui.securitycenter</code>）</strong>：统一侧边栏卡片柔光玻璃材质、支持双列图标与胶囊展开按钮、调整视频工具箱温控限制；在省电与电池页显示温度、健康百分比、完整耗电统计与更多充电选项。</li>
            </ul>
          `,
          en: `
            <ul>
              <li><strong>Dialer (<code>com.android.contacts</code>)</strong>: Customize dialpad backdrop blur, opacity, border width/opacity, and corner offset.</li>
              <li><strong>Portal (<code>com.miui.contentextension</code>)</strong>: Configure soft-glass material, corners, expanded height, floating size, scrim removal, persistent developer mode, and local CJK/EN OCR.</li>
              <li><strong>Sidebar & Battery (<code>com.miui.securitycenter</code>)</strong>: Unified soft-glass cards, two-column icon layout, capsule expand button, video toolbox thermal limit tuning, and battery temperature/health/full stats.</li>
            </ul>
          `,
        },
      },
      {
        id: 'smartcard-capture-gms',
        title: { zh: '智能卡、录屏截屏、互传与 GMS', en: 'Smart Card, Capture, MiShare & GMS' },
        html: {
          zh: `
            <ul>
              <li><strong>小米智能卡（<code>com.miui.tsmclient</code> / <code>com.mipay.wallet</code>）</strong>：自定义交通卡与门禁卡卡面（图片/ZIP 导入导出）、圆角与色彩，并同步应用到智能卡列表及小米钱包入口卡片。</li>
              <li><strong>截屏与录屏（<code>com.miui.screenshot</code> / <code>com.miui.screenrecorder</code>）</strong>：快速截屏、任意界面截屏、截图自动隐藏状态栏与超级岛；增加录屏高帧率与高码率选项并自定义输出目录。</li>
              <li><strong>小米互传与运动健康（<code>com.miui.mishare.connectivity</code> / <code>com.mi.health</code>）</strong>：强制启用小米互传中的隔空投送可用性检查；移除小米运动健康表盘 10 分钟试用限制。</li>
              <li><strong>国行 GMS 与 Joyose（<code>com.google.android.gms</code> / <code>com.xiaomi.joyose</code>）</strong>：解除国行 GMS 限制并开放 Google 服务扩展选项；通过 Joyose 开放游戏 GPU 设置入口。</li>
            </ul>
          `,
          en: `
            <ul>
              <li><strong>Xiaomi Smart Card (<code>com.miui.tsmclient</code> / <code>com.mipay.wallet</code>)</strong>: Custom transit and access card artwork via images or ZIP, corner and color tuning, synced across card lists and Mi Wallet.</li>
              <li><strong>Screenshot & Recorder (<code>com.miui.screenshot</code> / <code>com.miui.screenrecorder</code>)</strong>: Quick/anywhere screenshots with auto-hidden status bar and Super Island; extra recording frame-rate/bitrate presets and custom output paths.</li>
              <li><strong>MiShare & Mi Fitness (<code>com.miui.mishare.connectivity</code> / <code>com.mi.health</code>)</strong>: Override AirDrop availability checks in MiShare; remove the 10-minute watch-face trial limit.</li>
              <li><strong>China GMS & Joyose (<code>com.google.android.gms</code> / <code>com.xiaomi.joyose</code>)</strong>: Lift China-region GMS limits and expose game GPU settings via Joyose.</li>
            </ul>
          `,
        },
      },
      {
        id: 'experimental-controls',
        title: { zh: '实验性功能（环境检测、隐私拦截与云控）', en: 'Experimental Controls (Environment, Privacy & Cloud)' },
        html: {
          zh: `
            <div class="callout callout--warn">
              <div class="callout-title">默认关闭 · 启用前需阅读确认提示</div>
              <p>以下实验性功能默认全部关闭，首次启用前需依次确认应用内安全提示，并勾选对应作用域，不保证对所有应用或系统版本生效。</p>
            </div>
            <ul>
              <li><strong>环境检测（<code>com.xiaomi.trustservice</code> / <code>com.miui.securitycenter</code>）</strong>：位于“其他 → 环境检测”，提供总开关及小米信任服务、手机管家相关检测调整。</li>
              <li><strong>预装隐私拦截（<code>com.mobiletools.systemhelper</code> / <code>com.miui.guardprovider</code>）</strong>：分别控制上报端点、应用清单与使用统计、设备与 SIM 标识以及录屏录音采集拦截。</li>
              <li><strong>云控拦截（<code>com.android.htmlviewer</code> / <code>com.xiaomi.joyose</code>）</strong>：位于“其他 → 云控”，分别控制 HTML 查看器与 Joyose 的云端任务同步拦截。</li>
            </ul>
          `,
          en: `
            <div class="callout callout--warn">
              <div class="callout-title">Off by Default · Confirmation Required</div>
              <p>All experimental features below default to off, require confirming on-screen notices before first use, and do not guarantee uniform results across every app or build.</p>
            </div>
            <ul>
              <li><strong>Environment detection (<code>com.xiaomi.trustservice</code> / <code>com.miui.securitycenter</code>)</strong>: Found under Other -> Environment detection with a master switch and per-service controls.</li>
              <li><strong>Preinstalled privacy blocking (<code>com.mobiletools.systemhelper</code> / <code>com.miui.guardprovider</code>)</strong>: Separate controls for report endpoints, app inventory/usage stats, device/SIM identifiers, and screen/audio capture.</li>
              <li><strong>Cloud control (<code>com.android.htmlviewer</code> / <code>com.xiaomi.joyose</code>)</strong>: Found under Other -> Cloud control to block cloud-task synchronization.</li>
            </ul>
          `,
        },
      },
    ],
  },
  {
    id: 'features-navigation',
    groupId: 'features',
    icon: 'widget',
    title: { zh: '应用底部导航（22 款应用）', en: 'App Bottom Navigation (22 Apps)' },
    description: {
      zh: '为 22 款主流第三方与小米应用定制液态玻璃、MIUIX GlassNavigationBar、HyperOS / HarmonyOS 悬浮底部导航栏。',
      en: 'Customize Liquid Glass, MIUIX GlassNavigationBar, and floating HyperOS / HarmonyOS bottom bars across 22 apps.',
    },
    sections: [
      {
        id: 'nav-styles',
        title: { zh: '四种样式与精确材质配方', en: 'Four Styles & Precision Material Recipes' },
        html: {
          zh: `
            <ul>
              <li><strong>4 种导航风格</strong>：液态玻璃（Liquid Glass）、HyperOS 底部导航栏（基于 MIUIX <code>GlassNavigationBar</code> 悬浮玻璃胶囊与独立按钮）、HyperOS 悬浮与 HarmonyOS 悬浮样式。</li>
              <li><strong>高精度逐应用调节</strong>：三种悬浮样式支持逐应用独立调节宽高缩放（<code>-100.00%</code> 至 <code>100.00%</code>，精度 <code>0.01%</code>）、垂直偏移及圆角（<code>-96</code> 直角至 <code>0</code> 默认胶囊，背景与选中胶囊同步变化）。</li>
              <li><strong>光学材质与专享选项</strong>：支持全局配方与单应用独立覆盖（模糊、不透明度、折射、高光、色散）并可同步至模块自身导航栏；支持小红书独立发布按钮、Reddit 独立创建按钮、微信头像圆角、小米钱包标签筛选，以及 Reddit 与拼多多滑动进出动画。</li>
              <li><strong>管理体验</strong>：提供列表与 iOS 风格网格视图切换，主列表仅展示已安装应用及版本名，未安装应用归入独立展示页；支持停用指定应用适配并随时恢复。</li>
            </ul>
          `,
          en: `
            <ul>
              <li><strong>Four styles</strong>: Liquid Glass, HyperOS bottom bar (powered by MIUIX <code>GlassNavigationBar</code> floating capsule and trailing button), floating HyperOS, and floating HarmonyOS.</li>
              <li><strong>Precision geometry</strong>: Adjust width and height independently per app from <code>-100.00%</code> to <code>100.00%</code> in <code>0.01%</code> steps, plus vertical offset and corner radius (<code>-96</code> square to <code>0</code> capsule).</li>
              <li><strong>Optical recipes & app extras</strong>: Global or per-app blur, opacity, refraction, highlight, and dispersion recipes; app-specific options include Xiaohongshu publish button, Reddit create button, WeChat avatar corners, Mi Wallet tab filter, and slide animations in Reddit and Pinduoduo.</li>
              <li><strong>App management</strong>: Switch between list and iOS-style grid views, view installed app versions directly, and disable/restore individual apps cleanly.</li>
            </ul>
          `,
        },
      },
      {
        id: 'nav-app-list',
        title: { zh: '全部 22 款支持应用与包名', en: 'All 22 Supported Apps & Package IDs' },
        html: {
          zh: `
            <p>适配分析参考招商银行 <code>14.4.6</code>、美团 <code>12.68.202</code>、美团外卖 <code>8.85.1</code> 等版本。请在框架中按需勾选对应应用作用域：</p>
            <div class="table-wrap">
              <table class="doc-table">
                <thead>
                  <tr><th>应用名称</th><th>作用域包名</th><th>应用名称</th><th>作用域包名</th></tr>
                </thead>
                <tbody>
                  <tr><td>QQ</td><td><code>com.tencent.mobileqq</code></td><td>微信</td><td><code>com.tencent.mm</code></td></tr>
                  <tr><td>支付宝</td><td><code>com.eg.android.AlipayGphone</code></td><td>京东</td><td><code>com.jingdong.app.mall</code></td></tr>
                  <tr><td>拼多多</td><td><code>com.xunmeng.pinduoduo</code></td><td>美团</td><td><code>com.sankuai.meituan</code></td></tr>
                  <tr><td>美团外卖</td><td><code>com.sankuai.meituan.takeoutnew</code></td><td>招商银行</td><td><code>cmb.pb</code></td></tr>
                  <tr><td>小红书</td><td><code>com.xingin.xhs</code></td><td>微博</td><td><code>com.sina.weibo</code></td></tr>
                  <tr><td>Apple Music</td><td><code>com.apple.android.music</code></td><td>腾讯会议</td><td><code>com.tencent.wemeet.app</code></td></tr>
                  <tr><td>抖省省</td><td><code>com.ss.android.ugc.lifeservices</code></td><td>瑞幸咖啡</td><td><code>com.lucky.luckyclient</code></td></tr>
                  <tr><td>小米商城</td><td><code>com.xiaomi.shop</code></td><td>小米钱包</td><td><code>com.mipay.wallet</code></td></tr>
                  <tr><td>小米运动健康</td><td><code>com.mi.health</code></td><td>Instagram</td><td><code>com.instagram.android</code></td></tr>
                  <tr><td>Pinterest</td><td><code>com.pinterest</code></td><td>Reddit</td><td><code>com.reddit.frontpage</code></td></tr>
                  <tr><td>X</td><td><code>com.twitter.android</code></td><td>GitHub</td><td><code>com.github.android</code></td></tr>
                </tbody>
              </table>
            </div>
          `,
          en: `
            <p>Adaptation baselines include China Merchants Bank <code>14.4.6</code>, Meituan <code>12.68.202</code>, and Meituan Waimai <code>8.85.1</code>. Enable only the app scopes you need:</p>
            <div class="table-wrap">
              <table class="doc-table">
                <thead>
                  <tr><th>App</th><th>Package ID</th><th>App</th><th>Package ID</th></tr>
                </thead>
                <tbody>
                  <tr><td>QQ</td><td><code>com.tencent.mobileqq</code></td><td>WeChat</td><td><code>com.tencent.mm</code></td></tr>
                  <tr><td>Alipay</td><td><code>com.eg.android.AlipayGphone</code></td><td>JD.com</td><td><code>com.jingdong.app.mall</code></td></tr>
                  <tr><td>Pinduoduo</td><td><code>com.xunmeng.pinduoduo</code></td><td>Meituan</td><td><code>com.sankuai.meituan</code></td></tr>
                  <tr><td>Meituan Waimai</td><td><code>com.sankuai.meituan.takeoutnew</code></td><td>China Merchants Bank</td><td><code>cmb.pb</code></td></tr>
                  <tr><td>Xiaohongshu</td><td><code>com.xingin.xhs</code></td><td>Weibo</td><td><code>com.sina.weibo</code></td></tr>
                  <tr><td>Apple Music</td><td><code>com.apple.android.music</code></td><td>Tencent Meeting</td><td><code>com.tencent.wemeet.app</code></td></tr>
                  <tr><td>DouShengSheng</td><td><code>com.ss.android.ugc.lifeservices</code></td><td>Luckin Coffee</td><td><code>com.lucky.luckyclient</code></td></tr>
                  <tr><td>Xiaomi Shop</td><td><code>com.xiaomi.shop</code></td><td>Mi Wallet</td><td><code>com.mipay.wallet</code></td></tr>
                  <tr><td>Mi Fitness</td><td><code>com.mi.health</code></td><td>Instagram</td><td><code>com.instagram.android</code></td></tr>
                  <tr><td>Pinterest</td><td><code>com.pinterest</code></td><td>Reddit</td><td><code>com.reddit.frontpage</code></td></tr>
                  <tr><td>X</td><td><code>com.twitter.android</code></td><td>GitHub</td><td><code>com.github.android</code></td></tr>
                </tbody>
              </table>
            </div>
          `,
        },
      },
    ],
  },
];
