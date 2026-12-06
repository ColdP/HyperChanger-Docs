import type { DocPage } from '../types';

export const FEATURE_DOCS: DocPage[] = [
  {
    id: 'features-systemui',
    groupId: 'features',
    icon: 'controlCenter',
    title: { zh: '系统界面与系统界面组件', en: 'System UI & System UI Plugin' },
    description: {
      zh: '作用域：com.android.systemui、miui.systemui.plugin（关联扩展：com.xiaomi.xmsf、com.autonavi.minimap）',
      en: 'Scopes: com.android.systemui, miui.systemui.plugin (companion: com.xiaomi.xmsf, com.autonavi.minimap)',
    },
    sections: [
      {
        id: 'notifications-clear-frost',
        title: { zh: '通知中心、清透磨砂与柔光玻璃材质', en: 'Notification Shade, Clear Frost & Soft Glass' },
        html: {
          zh: `
            <p>所需作用域：<code>com.android.systemui</code>、<code>miui.systemui.plugin</code>。</p>
            <ul>
              <li><strong>独立表面调参</strong>：分别配置通知中心与控制中心背景，以及普通通知、媒体通知、焦点通知等卡片元素的材质、模糊半径、透明度与圆角。</li>
              <li><strong>清透磨砂材质参数（<code>ClearFrostHooks</code>）</strong>：在系统经典清透磨砂模式下，支持浅色/深色内置混色预设或自定义三层混色、通知与控制中心分开配置、控制中心明暗外观、元素混色不透明度、高光描边（多尺寸、45° 斜射光源、宽光场与高阶自定义）、表面阴影以及背景模糊/缩放/不透明度/自定义取色，且与柔光玻璃模式互不干扰。</li>
              <li><strong>iOS 风格通知中心</strong>：圆角壁纸面板、锁屏时钟与景深效果，支持选择锁屏壁纸或不显示壁纸、隐藏清除按钮、调整通知底部偏移，并同步显示已启用的锁屏小组件与左右快捷按钮（沿用原有操作与拖动手势，单独保存底部偏移）。已针对展开/收起卡顿与通知/控制中心切换时的壁纸模糊过渡进行性能优化（暂不支持动态壁纸）。</li>
              <li><strong>标题区与清除按钮</strong>：自定义通知中心标题区域的图标、文字、缩放与间距，以及清除按钮的样式与材质。</li>
              <li><strong>预设与分享</strong>：支持内置或用户预设，通过 JSON 或二维码分享通知、控制中心、经典控制中心、柔光玻璃与清透磨砂配置。</li>
            </ul>
          `,
          en: `
            <p>Required scopes: <code>com.android.systemui</code>, <code>miui.systemui.plugin</code>.</p>
            <ul>
              <li><strong>Independent surfaces</strong>: Configure notification shade and Control Center backdrops separately, plus materials, blur radius, opacity, and corners for regular, media, and focus notifications.</li>
              <li><strong>Clear Frost tuning (<code>ClearFrostHooks</code>)</strong>: Light/dark built-in presets or custom 3-layer blends, separate shade/Control Center profiles, Control Center light/dark mode, element blend opacity, highlight strokes (multiple sizes, 45-degree diagonal light, wide light field, advanced custom), surface shadows, and backdrop blur/scale/opacity/tint without affecting Soft Glass mode.</li>
              <li><strong>iOS-style notification center</strong>: Rounded wallpaper panel, lock-screen clock, depth effects, mirrored lock-screen widgets and left/right shortcuts (preserving gestures and independent bottom offset), with optimized open/close and blur transitions (live wallpapers unsupported).</li>
              <li><strong>Header & clear button</strong>: Customize notification shade header icons, labels, scale, spacing, and clear-button styling/material.</li>
              <li><strong>Presets & sharing</strong>: Share Notification, Control Center, Classic Control Center, Soft Glass, and Clear Frost presets via JSON or QR codes.</li>
            </ul>
          `,
        },
      },
      {
        id: 'control-center-volume',
        title: { zh: '新式控制中心、经典控制中心与音量面板', en: 'Modern & Classic Control Center & Volume Panel' },
        html: {
          zh: `
            <p>所需作用域：<code>com.android.systemui</code>、<code>miui.systemui.plugin</code>（切换经典控制中心样式时需额外勾选 <code>com.android.settings</code> 并开启“解锁旧版控制中心样式”）。</p>
            <ul>
              <li><strong>新式控制中心布局（<code>ControlCenterHooks</code>）</strong>：支持 WLAN、数据网络、媒体、亮度与音量磁贴的竖屏与横屏独立布局、磁贴圆角平滑度、小磁贴自动补位、隐藏媒体来源图标、自动取色大封面媒体卡片、多页垂直分页与侧边指示条、专注模式控制卡片及一键还原布局。</li>
              <li><strong>快捷连接卡片与分组磁贴</strong>：从磁贴目录选择上部面板项目并记忆磁贴尺寸；新增<strong>快捷连接卡片</strong>将 Wi-Fi、移动数据、蓝牙、热点集中至单张卡片并独立调节圆角；支持将多枚磁贴组合为可展开的<strong>分组磁贴</strong>（独立配置槽位、激活色、展开布局与点按行为），编辑页提供系统风格图标与实时媒体封面预览。</li>
              <li><strong>顶栏与底部按钮</strong>：自定义控制中心顶部内容（系统默认、大时钟或信号状态栏）、日期间距、红色“1”、运营商文本、信号图标样式、双卡镂空/描边标签、独立电池百分比位置与顶部高度；顶部按钮支持纯色/高级材质/柔光玻璃并可移至底部，上下位置分别保存缩放、圆角与间距。</li>
              <li><strong>经典控制中心优化（<code>ClassicControlCenterHook</code>）</strong>：面向旧版下拉面板（默认关闭），支持柔光玻璃与清透磨砂材质（跟随全局或独立调参）、自定义磁贴网格、卡片样式、亮度与媒体音量滑块及顶栏快捷按钮。</li>
              <li><strong>音量面板</strong>：独立调节音量面板模糊、玻璃强度、背景透明度、圆角与音量条宽高。</li>
            </ul>
          `,
          en: `
            <p>Required scopes: <code>com.android.systemui</code>, <code>miui.systemui.plugin</code> (add <code>com.android.settings</code> and enable "Unlock legacy Control Center style" for Classic Control Center).</p>
            <ul>
              <li><strong>Modern Control Center (<code>ControlCenterHooks</code>)</strong>: Separate portrait/landscape layouts for Wi-Fi, mobile data, media, brightness, and volume tiles, corner smoothing, auto small-tile fill, hidden media source badge, adaptive-color large media cover, vertical multi-page paging with side indicator, Focus Mode card, and layout reset.</li>
              <li><strong>Quick Connect & tile groups</strong>: Pick upper-panel tiles with remembered sizing; combine Wi-Fi, mobile data, Bluetooth, and hotspot into a single <strong>Quick Connect</strong> card; build expandable <strong>tile groups</strong> with per-slot colors, expanded layout, and tap actions, previewed with live media artwork.</li>
              <li><strong>Header & relocated top buttons</strong>: Customize header mode (default, large clock, signal bar), date spacing, red "1", carrier text, signal icon style, hollow/outlined dual-SIM badges, independent battery percentage position, and header height; top buttons support solid/advanced/soft-glass surfaces and can move to the bottom with independent geometry.</li>
              <li><strong>Classic Control Center (<code>ClassicControlCenterHook</code>)</strong>: Off by default. Adds Soft Glass / Clear Frost materials, custom tile grids, card styles, brightness/media sliders, and top-bar shortcuts.</li>
              <li><strong>Volume panel</strong>: Tune blur, glass strength, backdrop opacity, corner radius, and slider width/height.</li>
            </ul>
          `,
        },
      },
      {
        id: 'super-island-statusbar',
        title: { zh: '超级岛、状态栏与手势提示条', en: 'Super Island, Status Bar & Gesture Handle' },
        html: {
          zh: `
            <p>所需作用域：<code>com.android.systemui</code>（焦点通知/白名单放宽需 <code>com.xiaomi.xmsf</code>；Quick Share 接入需 <code>com.google.android.gms</code>）。</p>
            <ul>
              <li><strong>超级岛几何与材质</strong>：自定义超级岛宽度、大小岛间距、收起态平滑轮廓与背景材质；展开态支持独立柔光玻璃参数或跟随全局。</li>
              <li><strong>白名单与模拟器</strong>：移除部分焦点通知与超级岛白名单限制，调整通知背景与媒体卡片，支持 Quick Share 快传接入超级岛，内置普通、焦点与媒体通知模拟器。</li>
              <li><strong>状态栏增强（<code>StatusBarHooks</code>）</strong>：显示状态栏秒数、双排移动信号、网络类型文本，自定义图标显隐、缩放、位置与间距；支持<strong>时钟右侧图标布局</strong>（将勿扰、闹钟、网速、蓝牙等移至时钟右侧，调节距离、间距、缩放与垂直偏移），专注模式下可用当前模式图标替换勿扰图标。</li>
              <li><strong>全局手势提示条</strong>：自定义底部手势条样式与尺寸。</li>
            </ul>
          `,
          en: `
            <p>Required scope: <code>com.android.systemui</code> (add <code>com.xiaomi.xmsf</code> for whitelist relaxation; <code>com.google.android.gms</code> for Quick Share).</p>
            <ul>
              <li><strong>Super Island geometry & glass</strong>: Tune width, large-small island spacing, collapsed contour smoothing, background materials, and independent or global soft-glass parameters when expanded.</li>
              <li><strong>Whitelist & simulator</strong>: Relax selected focus-notification and Super Island whitelists, integrate Quick Share, and test with built-in regular, focus, and media notification simulators.</li>
              <li><strong>Status bar (<code>StatusBarHooks</code>)</strong>: Seconds display, stacked mobile signals, network-type labels, icon visibility/scale/spacing, and <strong>right-of-clock icon layout</strong> (DND, alarm, network speed, Bluetooth) with Focus Mode icon replacement.</li>
              <li><strong>Global gesture handle</strong>: Customize bottom gesture indicator style and dimensions.</li>
            </ul>
          `,
        },
      },
      {
        id: 'lockscreen-music',
        title: { zh: '锁屏、锁屏小组件与音乐锁屏', en: 'Lock Screen, Widgets & Music Lock Screen' },
        html: {
          zh: `
            <p>所需作用域：<code>com.android.systemui</code>（高德导航胶囊联动需 <code>com.autonavi.minimap</code>）。</p>
            <ul>
              <li><strong>锁屏时钟与避让（<code>LockscreenClockCustomHooks</code>）</strong>：自定义时钟外观、水平位置与景深效果；“时钟避让”让大数字随壁纸主体轮廓自适应拉伸并自动协调景深冲突。</li>
              <li><strong>锁屏元素与胶囊（<code>LockscreenHooks</code>）</strong>：自定义充电文本、底部文本、左右快捷方式、手势提示线（材质、宽高缩放、偏移与解锁提示动画）、指纹图标、密码键盘、锁屏编辑页背景、模板数量上限、人脸解锁超级岛与高德地图导航胶囊联动。</li>
              <li><strong>锁屏小组件</strong>：最多两行共 8 格自由布局（宽版/高版占多格），涵盖世界时钟、倒计时、便签、活动圆环、手电筒、天气、电量、日出日落、步数、闹钟、日程与签名图片；支持排序、跟随时钟底部、缩放/垂直位置、自定义配色材质与点击切换手电筒/铃声模式。进入音乐封面或歌词锁屏时自动隐藏，退出后恢复。</li>
              <li><strong>音乐锁屏（<code>hypermusiccover</code>）</strong>：支持封面、迷你播放器、全屏歌词与简略歌词；黑胶唱片封面支持旋转动画、唱臂唱头、自定义配色与保留壁纸模糊，简略歌词可搭配任意封面样式，并内置本地歌词库管理。</li>
            </ul>
          `,
          en: `
            <p>Required scope: <code>com.android.systemui</code> (add <code>com.autonavi.minimap</code> for AMap navigation capsule).</p>
            <ul>
              <li><strong>Lock-screen clock & avoidance (<code>LockscreenClockCustomHooks</code>)</strong>: Customize clock appearance, horizontal offset, depth, and adaptive "Clock Avoidance" digit stretching around wallpaper subjects.</li>
              <li><strong>Elements & capsules (<code>LockscreenHooks</code>)</strong>: Customize charging text, bottom text/shortcuts, gesture line (material, scale, offset, unlock animation), fingerprint icon, PIN pad, editor background, template limit, face-unlock island, and AMap navigation capsule.</li>
              <li><strong>Lock-screen widgets</strong>: Up to 2 rows / 8 slots combining world clock, countdown, notes, activity rings, flashlight, weather, battery, sunrise/sunset, steps, alarm, schedule, and signature image; auto-hides during music cover/lyrics mode.</li>
              <li><strong>Music lock screen (<code>hypermusiccover</code>)</strong>: Cover, mini player, full-screen and compact lyrics, rotating vinyl record with tonearm, custom colors, wallpaper blur retention, and local lyrics manager.</li>
            </ul>
          `,
        },
      },
    ],
  },
  {
    id: 'features-framework',
    groupId: 'features',
    icon: 'framework',
    title: { zh: '系统框架', en: 'System Framework' },
    description: {
      zh: '作用域：system — 自由窗口增强、音量与安全行为及全局系统框架 Hook',
      en: 'Scope: system — Freeform window controls, volume/security behaviors, and framework-level hooks',
    },
    sections: [
      {
        id: 'framework-freeform',
        title: { zh: '自由窗口（小窗）增强', en: 'Freeform Window Enhancements' },
        html: {
          zh: `
            <p>所需作用域：<code>system</code>（修改系统框架选项后通常需要重启设备生效）。</p>
            <ul>
              <li><strong>多小窗支持</strong>：解除系统同时开启的小窗数量限制。</li>
              <li><strong>强制小窗</strong>：允许未声明支持自由窗口的应用以小窗形态打开。</li>
              <li><strong>记住小窗状态与位置</strong>：重新以小窗打开应用时恢复上次的窗口尺寸与屏幕坐标。</li>
              <li><strong>贴边小窗后台活动</strong>：小窗贴边挂起时保持应用前台/后台活跃状态不被暂停。</li>
            </ul>
          `,
          en: `
            <p>Required scope: <code>system</code> (reboot is typically required after changing System Framework options).</p>
            <ul>
              <li><strong>Multiple freeform windows</strong>: Lift the system limit on simultaneous freeform windows.</li>
              <li><strong>Forced freeform</strong>: Allow apps that do not declare freeform support to open in freeform mode.</li>
              <li><strong>Remember window state & position</strong>: Restore previous freeform dimensions and coordinates on reopen.</li>
              <li><strong>Edge-docked background activity</strong>: Keep apps active when docked to the screen edge.</li>
            </ul>
          `,
        },
      },
      {
        id: 'framework-behavior',
        title: { zh: '音量、深色模式与系统安全行为', en: 'Volume, Dark Mode & System Behavior' },
        html: {
          zh: `
            <ul>
              <li><strong>音量即时调节</strong>：按下音量键时立即调节音量，无需先唤醒音量面板再二次按键。</li>
              <li><strong>移除高音量安全提示</strong>：消除连接耳机调高媒体音量时的系统安全弹窗打断。</li>
              <li><strong>强制深色模式</strong>：在系统框架层为未适配深色模式的应用强制启用深色渲染。</li>
              <li><strong>原生应用安装器</strong>：绕过定制安装器流程，使用 Android 原生软件包安装程序。</li>
              <li><strong>关闭 72 小时强制密码</strong>：禁用系统每 72 小时要求重新输入锁屏密码而非生物识别解锁的策略。</li>
            </ul>
          `,
          en: `
            <ul>
              <li><strong>Immediate volume adjustment</strong>: Adjust volume on the first key press without waking the panel first.</li>
              <li><strong>Remove high-volume warning</strong>: Suppress the high-volume safety dialog when using headphones.</li>
              <li><strong>Forced dark mode</strong>: Force dark rendering at the framework layer for apps without native dark themes.</li>
              <li><strong>Native package installer</strong>: Use the stock Android package installer flow.</li>
              <li><strong>Disable 72-hour PIN re-entry</strong>: Turn off mandatory lock-screen PIN verification every 72 hours.</li>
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
    title: { zh: '系统桌面', en: 'System Launcher' },
    description: {
      zh: '作用域：com.miui.home — HyperOS 4 Rust 桌面 Dock、文件夹增强、图标替换、弹簧动画与小部件',
      en: 'Scope: com.miui.home — HyperOS 4 Rust Launcher Dock, folder enhancements, icon overrides, spring animations, and widgets',
    },
    sections: [
      {
        id: 'launcher-dock',
        title: { zh: 'HyperOS 4 Rust 桌面自定义 Dock', en: 'HyperOS 4 Rust Launcher Custom Dock' },
        html: {
          zh: `
            <p>所需作用域：<code>com.miui.home</code>（初次启用原生补丁建议重启设备；底层原生补丁由 <code>src/main/cpp</code> 构建）。</p>
            <ul>
              <li><strong>材质与入场动画</strong>：为兼容的 HyperOS 4 Rust 桌面添加 Dock，支持纯色、高级材质、柔光玻璃与入场动画。</li>
              <li><strong>几何与光学参数</strong>：独立调节 Dock 高度、水平/底部边距、圆角、颜色、透明度与模糊半径；柔光玻璃支持调节玻璃模糊及光学参数，可跟随全局参数或选择系统默认参数。</li>
              <li><strong>图标偏移与对齐</strong>：支持调节 Dock 图标垂直偏移，精细对齐不同高度的 Dock 胶囊。</li>
            </ul>
          `,
          en: `
            <p>Required scope: <code>com.miui.home</code> (a reboot is recommended on first enable; native patches are built from <code>src/main/cpp</code>).</p>
            <ul>
              <li><strong>Surfaces & entrance animation</strong>: Adds a customizable Dock to compatible HyperOS 4 Rust launchers with solid, advanced-material, or soft-glass surfaces and entrance animations.</li>
              <li><strong>Geometry & optics</strong>: Tune Dock height, horizontal/bottom margins, corner radius, color, opacity, blur, and soft-glass optics (independent, global, or system default).</li>
              <li><strong>Icon alignment</strong>: Adjust vertical offset for Dock icons to match custom Dock heights.</li>
            </ul>
          `,
        },
      },
      {
        id: 'launcher-folder',
        title: { zh: '文件夹增强与材质（适配 Rust 桌面 8.01.02.9239）', en: 'Folder Enhancements (Rust Launcher 8.01.02.9239)' },
        html: {
          zh: `
            <ul>
              <li><strong>iOS 风格文件夹背景</strong>：跟随桌面材质，支持调节连续圆角、背景缩放与全屏模糊。</li>
              <li><strong>竖屏三列整页翻页</strong>：竖屏三列文件夹支持每页显示 9 个应用并左右整页切换。</li>
              <li><strong>边缘渐进模糊</strong>：纵向滚动文件夹时开启上下边缘渐进模糊，图标与文字越靠近边缘越模糊。</li>
              <li><strong>布局参数</strong>：独立配置文件夹与最近任务材质、自定义文件夹列数与图标行间距。</li>
            </ul>
          `,
          en: `
            <ul>
              <li><strong>iOS-style folder backdrop</strong>: Follows launcher material with tunable continuous corners, background scale, and full-screen blur.</li>
              <li><strong>Portrait 3-column paging</strong>: Display 9 apps per page in portrait 3-column folders with horizontal page swiping.</li>
              <li><strong>Progressive vertical edge blur</strong>: Smoothly blurs icons and labels near the top and bottom edges while scrolling vertically.</li>
              <li><strong>Layout tuning</strong>: Independent folder/recents materials, custom column counts, and icon row spacing.</li>
            </ul>
          `,
        },
      },
      {
        id: 'launcher-icons-anim-widgets',
        title: { zh: '桌面图标、弹簧动画、小部件与最近任务', en: 'Icons, Spring Animations, Widgets & Recents' },
        html: {
          zh: `
            <ul>
              <li><strong>桌面图标定制</strong>：支持应用图标包、逐应用换图标与本地图片导入，可调节裁剪形状、圆角、底色与描边（将自定义图标应用到桌面需 Root 权限）。</li>
              <li><strong>应用启闭弹簧动画（<code>dockmotion</code>）</strong>：自定义桌面应用打开与关闭动画曲线，支持实时预览、保存与分享弹簧预设，精细调节阻尼、响应时长、过渡倾角与圆角补偿。</li>
              <li><strong>小部件增强（<code>WidgetCapabilityHooks</code> / <code>WidgetGlassHooks</code>）</strong>：解除 HyperOS 小部件白名单限制，允许安卓小部件参与堆叠并解锁安卓小部件柔光玻璃背景。</li>
              <li><strong>最近任务</strong>：支持隐藏最近任务底部的清除按钮，并可选择保留或移除其点击功能。</li>
            </ul>
          `,
          en: `
            <ul>
              <li><strong>Icon overrides</strong>: Apply icon packs, per-app icon replacements, or local images with crop shape, corner radius, background fill, and stroke tuning (Root required to apply).</li>
              <li><strong>Spring animations (<code>dockmotion</code>)</strong>: Customize open/close spring curves with live preview, preset saving/sharing, damping, response time, transition tilt, and corner compensation.</li>
              <li><strong>Widget unlocks (<code>WidgetCapabilityHooks</code> / <code>WidgetGlassHooks</code>)</strong>: Lift HyperOS widget whitelist limits, enable Android widget stacking, and unlock soft-glass backgrounds.</li>
              <li><strong>Recents</strong>: Hide the recents clear button while optionally keeping or disabling its tap action.</li>
            </ul>
          `,
        },
      },
    ],
  },
  {
    id: 'features-aod',
    groupId: 'features',
    icon: 'aod',
    title: { zh: '息屏显示', en: 'Always-On Display (AOD)' },
    description: {
      zh: '作用域：com.miui.aod — 自定义锁屏/息屏时钟字体接入与材质转换限制解除',
      en: 'Scope: com.miui.aod — Custom lock-screen/AOD clock fonts and lifting material OTA conversion limits',
    },
    sections: [
      {
        id: 'aod-clock-fonts',
        title: { zh: '自定义时钟字体与材质解锁', en: 'Custom Clock Fonts & Material Unlocks' },
        html: {
          zh: `
            <p>所需作用域：<code>com.miui.aod</code>（锁屏侧渲染配合 <code>com.android.systemui</code>）。</p>
            <ul>
              <li><strong>时钟字体库（<code>ClockFontSubset</code>）</strong>：在模块内导入并预览本地 TTF / OTF 字体文件，支持将完整字体转换为精简的纯数字子集字体以降低内存占用。</li>
              <li><strong>系统编辑器原生选择</strong>：导入后可直接在系统「息屏与锁屏」编辑器的「字体」列表中选用自定义字体。</li>
              <li><strong>解除材质 OTA 转换限制</strong>：解除息屏时钟玻璃材质与叠加材质的 OTA 转换限制，让更多时钟样式完整保留玻璃光学效果。</li>
            </ul>
          `,
          en: `
            <p>Required scope: <code>com.miui.aod</code> (paired with <code>com.android.systemui</code> for lock-screen rendering).</p>
            <ul>
              <li><strong>Clock font library (<code>ClockFontSubset</code>)</strong>: Import and preview local TTF/OTF fonts, with one-tap conversion to lightweight digits-only subsets.</li>
              <li><strong>Native editor integration</strong>: Imported fonts appear directly inside the system AOD & Lock Screen editor font picker.</li>
              <li><strong>Lift material OTA limits</strong>: Removes OTA conversion restrictions on glass and overlay AOD clock materials.</li>
            </ul>
          `,
        },
      },
    ],
  },
  {
    id: 'features-wallpaper',
    groupId: 'features',
    icon: 'wallpaper',
    title: { zh: '壁纸', en: 'Wallpaper' },
    description: {
      zh: '作用域：com.miui.miwallpaper — 趣味光栅动态壁纸、壁纸导出与 HyperChanger 景深壁纸包',
      en: 'Scope: com.miui.miwallpaper — Raster live wallpapers, wallpaper export, and HyperChanger depth-wallpaper packs',
    },
    sections: [
      {
        id: 'wallpaper-features',
        title: { zh: '动态壁纸、景深壁纸包与导出', en: 'Live Wallpapers, Depth Packs & Export' },
        html: {
          zh: `
            <p>所需作用域：<code>com.miui.miwallpaper</code>。</p>
            <ul>
              <li><strong>HyperChanger 景深壁纸包（<code>CustomDepthWallpaperHooks</code>）</strong>：支持导入、管理、预览并启用自定义景深壁纸包，与锁屏时钟景深和时钟避让无缝配合。</li>
              <li><strong>趣味光栅动态壁纸</strong>：自定义配置光栅动态壁纸参数与素材。</li>
              <li><strong>壁纸导出</strong>：一键导出当前正在使用的桌面壁纸与锁屏壁纸原图，方便二次编辑或备份。</li>
            </ul>
          `,
          en: `
            <p>Required scope: <code>com.miui.miwallpaper</code>.</p>
            <ul>
              <li><strong>Depth-wallpaper packs (<code>CustomDepthWallpaperHooks</code>)</strong>: Import, manage, preview, and apply HyperChanger depth-wallpaper packs seamlessly with lock-screen clock depth and avoidance.</li>
              <li><strong>Raster live wallpapers</strong>: Configure raster-effect live wallpaper assets and behavior.</li>
              <li><strong>Wallpaper export</strong>: Export the currently active home-screen and lock-screen wallpapers directly.</li>
            </ul>
          `,
        },
      },
    ],
  },
  {
    id: 'features-themes',
    groupId: 'features',
    icon: 'theme',
    title: { zh: '主题壁纸', en: 'Themes' },
    description: {
      zh: '作用域：com.android.thememanager — 全局主题柔光玻璃保留与背屏壁纸授权修复',
      en: 'Scope: com.android.thememanager — Soft-glass preservation after global themes and rear-screen authorization fixes',
    },
    sections: [
      {
        id: 'themes-capabilities',
        title: { zh: '柔光玻璃保留与背屏主题兼容', en: 'Soft-Glass Preservation & Rear-Screen Compatibility' },
        html: {
          zh: `
            <p>所需作用域：<code>com.android.thememanager</code>。</p>
            <ul>
              <li><strong>应用全局主题后保留柔光玻璃</strong>：防止切换第三方或系统全局主题时重置 HyperChanger 的柔光玻璃材质配置。</li>
              <li><strong>背屏壁纸数量上限</strong>：自定义放宽背屏可用壁纸的数量限制。</li>
              <li><strong>授权冲突修复</strong>：修复主题修改与背屏主题、背屏壁纸授权流程之间的冲突。</li>
            </ul>
          `,
          en: `
            <p>Required scope: <code>com.android.thememanager</code>.</p>
            <ul>
              <li><strong>Preserve Soft Glass</strong>: Keeps HyperChanger soft-glass materials intact after applying global themes.</li>
              <li><strong>Rear-screen wallpaper limit</strong>: Raise the maximum number of allowed rear-screen wallpapers.</li>
              <li><strong>Authorization conflict fix</strong>: Resolves conflicts between theme modifications and rear-screen theme/wallpaper authorization flows.</li>
            </ul>
          `,
        },
      },
    ],
  },
  {
    id: 'features-appvault',
    groupId: 'features',
    icon: 'appVault',
    title: { zh: '智能助理（负一屏）', en: 'Personal Assistant (App Vault)' },
    description: {
      zh: '作用域：com.miui.personalassistant — 负一屏背景、壁纸模糊与小部件柔光玻璃',
      en: 'Scope: com.miui.personalassistant — App Vault backgrounds, wallpaper blur, and soft-glass widgets',
    },
    sections: [
      {
        id: 'appvault-capabilities',
        title: { zh: '负一屏背景与小部件材质', en: 'Background, Blur & Widget Glass' },
        html: {
          zh: `
            <p>所需作用域：<code>com.miui.personalassistant</code>（核心实现：<code>PersonalAssistantBackgroundHooks</code>、<code>PersonalAssistantWallpaperHooks</code>、<code>AssistantWidgetGlassPage</code>）。</p>
            <ul>
              <li><strong>背景来源切换</strong>：支持使用系统默认背景、跟随桌面壁纸或自定义负一屏背景图片。</li>
              <li><strong>壁纸模糊控制</strong>：完全移除负一屏壁纸模糊，或按需自由调节模糊强度。</li>
              <li><strong>小部件柔光玻璃</strong>：独立配置负一屏小部件的柔光玻璃光学参数，并配合系统桌面合并本地小部件目录。</li>
            </ul>
          `,
          en: `
            <p>Required scope: <code>com.miui.personalassistant</code> (<code>PersonalAssistantBackgroundHooks</code>, <code>PersonalAssistantWallpaperHooks</code>, <code>AssistantWidgetGlassPage</code>).</p>
            <ul>
              <li><strong>Background source</strong>: Choose system default, home-screen wallpaper, or a custom App Vault image.</li>
              <li><strong>Wallpaper blur</strong>: Completely remove or finely adjust App Vault wallpaper blur intensity.</li>
              <li><strong>Soft-glass widgets</strong>: Independently tune soft-glass surfaces for App Vault widgets and merge local widget catalogues with the launcher.</li>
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
    title: { zh: '系统设置与小米设置', en: 'Settings & Xiaomi Settings' },
    description: {
      zh: '作用域：com.android.settings、com.xiaomi.misettings — 双栏布局、悬浮搜索、我的设备卡片与系统选项解锁',
      en: 'Scopes: com.android.settings, com.xiaomi.misettings — Dual-pane layout, floating search, My Device cards, and system unlocks',
    },
    sections: [
      {
        id: 'settings-layout-search',
        title: { zh: '首页布局、标题栏模糊与悬浮搜索', en: 'Home Layout, Title-Bar Blur & Floating Search' },
        html: {
          zh: `
            <p>所需作用域：<code>com.android.settings</code>（扩展刷新率/自动锁屏需 <code>com.xiaomi.misettings</code>）。</p>
            <ul>
              <li><strong>设置首页双栏模式（<code>SettingsLayoutHooks</code>）</strong>：自由调节左右分栏比例、开启仅横屏双栏模式，以及强制解锁设置应用横屏显示。</li>
              <li><strong>标题栏渐变模糊（<code>SettingsTitleBarBlurHooks</code>）</strong>：为系统设置顶部标题栏添加细腻的渐变模糊过渡。</li>
              <li><strong>高级材质悬浮搜索框（<code>SettingsFloatingSearchHooks</code>）</strong>：在首页启用高级材质悬浮搜索框，自定义尺寸、图标/文字缩放与材质参数。</li>
              <li><strong>入口与排版（<code>SettingsEntryIconHooks</code>）</strong>：自定义首页入口图标、文案、添加 HyperChanger 模块快捷入口，并调整首页图标/文字缩放与行间距。</li>
            </ul>
          `,
          en: `
            <p>Required scopes: <code>com.android.settings</code> (add <code>com.xiaomi.misettings</code> for extended refresh-rate and auto-lock options).</p>
            <ul>
              <li><strong>Dual-pane home (<code>SettingsLayoutHooks</code>)</strong>: Tune left/right split ratio, landscape-only dual-pane mode, and forced landscape rotation.</li>
              <li><strong>Title-bar gradient blur (<code>SettingsTitleBarBlurHooks</code>)</strong>: Smooth progressive blur behind the Settings title bar.</li>
              <li><strong>Floating search bar (<code>SettingsFloatingSearchHooks</code>)</strong>: Advanced-material floating search bar with custom size, icon/text scale, and material parameters.</li>
              <li><strong>Entries & spacing (<code>SettingsEntryIconHooks</code>)</strong>: Customize entry icons/labels, inject a HyperChanger shortcut, and adjust icon/text scale and row spacing.</li>
            </ul>
          `,
        },
      },
      {
        id: 'settings-my-device-unlocks',
        title: { zh: '我的设备卡片与隐藏系统选项解锁', en: 'My Device Cards & Hidden Option Unlocks' },
        html: {
          zh: `
            <ul>
              <li><strong>我的设备页面定制</strong>：自定义页面背景、设备卡片（含 <code>ColorOS</code> 风格、样式 4、独立设备详情页与莫奈存储进度条）、品牌 LOGO、机型图片与显示的硬件参数。</li>
              <li><strong>本地与云端设备参数预设库</strong>：直接预览、下载并一键应用社区维护的机型参数预设。</li>
              <li><strong>系统功能入口解锁</strong>：解锁更多自动锁屏时间与屏幕刷新率档位（<code>com.xiaomi.misettings</code>）、显示 Google 服务入口、查看已保存 Wi-Fi 密码，以及解锁旧版经典控制中心样式切换入口。</li>
            </ul>
          `,
          en: `
            <ul>
              <li><strong>My Device customization</strong>: Custom page backgrounds, ColorOS / Style 4 cards, separated device details, Monet storage progress bars, custom logos, device renders, and hardware specs.</li>
              <li><strong>Local & cloud preset library</strong>: Preview, download, and apply community device-profile presets.</li>
              <li><strong>System unlocks</strong>: Expose extra auto-lock and refresh-rate steps (<code>com.xiaomi.misettings</code>), Google services entry, saved Wi-Fi passwords, and the legacy Control Center style toggle.</li>
            </ul>
          `,
        },
      },
    ],
  },
  {
    id: 'features-updater',
    groupId: 'features',
    icon: 'update',
    title: { zh: '系统更新', en: 'System Updater' },
    description: {
      zh: '作用域：com.android.updater — 更新管理、OTA 限制移除、自定义版本号与多系统界面风格',
      en: 'Scope: com.android.updater — Update blocking, OTA checks, custom version labels, and multi-OS themes',
    },
    sections: [
      {
        id: 'updater-controls',
        title: { zh: '更新拦截、版本号与界面主题定制', en: 'Update Controls, Versioning & UI Themes' },
        html: {
          zh: `
            <p>所需作用域：<code>com.android.updater</code>（含 <code>SystemUpdateTitleBarBlurHooks</code>）。</p>
            <ul>
              <li><strong>更新与 OTA 管理</strong>：禁用系统更新检查、移除部分 OTA 校验限制，并自定义显示的系统版本号与 SOTA 版本号。</li>
              <li><strong>多系统界面风格</strong>：提供 <strong>ColorOS</strong>、<strong>iOS</strong> 与 <strong>One UI</strong> 三种更新界面主题。</li>
              <li><strong>视觉细节自定义</strong>：独立配置背景、品牌标识、版本信息排版、更新说明卡片、操作按钮、下载进度条，并可单独开启标题栏渐变模糊。</li>
            </ul>
          `,
          en: `
            <p>Required scope: <code>com.android.updater</code> (including <code>SystemUpdateTitleBarBlurHooks</code>).</p>
            <ul>
              <li><strong>Update & OTA controls</strong>: Disable update checks, bypass selected OTA limits, and customize displayed OS and SOTA version strings.</li>
              <li><strong>Multi-OS UI themes</strong>: Switch the updater UI to <strong>ColorOS</strong>, <strong>iOS</strong>, or <strong>One UI</strong> style.</li>
              <li><strong>Visual customization</strong>: Configure custom backgrounds, brand logos, version headers, changelog cards, buttons, download progress bars, and title-bar gradient blur.</li>
            </ul>
          `,
        },
      },
    ],
  },
  {
    id: 'features-rearscreen',
    groupId: 'features',
    icon: 'rearScreen',
    title: { zh: '背屏中心', en: 'Rear-Screen Center' },
    description: {
      zh: '作用域：com.xiaomi.subscreencenter（网易云投放需 com.netease.cloudmusic）',
      en: 'Scope: com.xiaomi.subscreencenter (add com.netease.cloudmusic for native mini player casting)',
    },
    sections: [
      {
        id: 'rearscreen-apps-ai',
        title: { zh: '背屏 AI、自定义应用与手势启动', en: 'Rear AI, Custom Apps & Swipe Launch' },
        html: {
          zh: `
            <p>所需作用域：<code>com.xiaomi.subscreencenter</code>（<code>RearMusicWhitelistHooks</code> / <code>RearMiniPlayerHooks</code>）。</p>
            <ul>
              <li><strong>背屏 AI 与应用管理</strong>：解锁部分背屏 AI 功能，管理导入的自定义背屏应用，并自由选择背屏音乐控件可用的音乐应用白名单。</li>
              <li><strong>手势启动与强制投放</strong>：支持从背屏右侧向左滑动快速启动指定应用；支持强制允许所有 Activity 在背屏打开（部分应用仍需自身适配小屏布局）。</li>
              <li><strong>网易云音乐原生迷你播放器</strong>：勾选 <code>com.netease.cloudmusic</code> 后，支持以固定显示屏 1 投放流程在背屏启动网易云音乐原生迷你播放器（适配基线 <code>9.5.37</code>，需在设备解锁后使用）。</li>
            </ul>
          `,
          en: `
            <p>Required scope: <code>com.xiaomi.subscreencenter</code> (<code>RearMusicWhitelistHooks</code> / <code>RearMiniPlayerHooks</code>).</p>
            <ul>
              <li><strong>Rear AI & app management</strong>: Unlock selected rear-screen AI capabilities, manage custom rear apps, and configure the music-widget app whitelist.</li>
              <li><strong>Gesture launch & forced Activities</strong>: Swipe left from the right edge of the rear display to launch a chosen app, and optionally allow any Activity to open on the rear screen.</li>
              <li><strong>NetEase Cloud Music mini player</strong>: With <code>com.netease.cloudmusic</code> enabled, cast the native mini player (baseline <code>9.5.37</code>) to rear display 1 after unlocking the device.</li>
            </ul>
          `,
        },
      },
    ],
  },
  {
    id: 'features-misound',
    groupId: 'features',
    icon: 'sound',
    title: { zh: '小米声音', en: 'Xiaomi Sound' },
    description: {
      zh: '作用域：com.miui.misound — BOSE 调音方案解锁与自定义音效徽标',
      en: 'Scope: com.miui.misound — BOSE tuning profile unlock and custom sound-effect badges',
    },
    sections: [
      {
        id: 'misound-bose',
        title: { zh: 'BOSE 调音解锁与音效徽标', en: 'BOSE Tuning & Sound Badges' },
        html: {
          zh: `
            <p>所需作用域：<code>com.miui.misound</code>（入口徽标联动需 <code>com.android.settings</code>）。</p>
            <ul>
              <li><strong>BOSE 调音方案</strong>：在兼容设备上开放系统内置的 BOSE 调音选项。</li>
              <li><strong>自定义音效徽标</strong>：自定义音质音效页面中显示的品牌调音徽标。</li>
            </ul>
            <div class="callout">
              <div class="callout-title">效果说明</div>
              <p>该功能仅开放系统内置调音方案与界面入口，实际听感取决于设备扬声器与底层音频配置，不保证音质提升。</p>
            </div>
          `,
          en: `
            <p>Required scope: <code>com.miui.misound</code> (pair with <code>com.android.settings</code> for settings entry badges).</p>
            <ul>
              <li><strong>BOSE tuning profiles</strong>: Exposes built-in BOSE audio tuning options on compatible devices.</li>
              <li><strong>Custom sound badges</strong>: Customize the tuning badge displayed in Sound & Vibration settings.</li>
            </ul>
            <div class="callout">
              <div class="callout-title">Note</div>
              <p>This feature only unlocks existing system tuning profiles and UI entries; actual audio output depends on hardware and firmware.</p>
            </div>
          `,
        },
      },
    ],
  },
  {
    id: 'features-camera',
    groupId: 'features',
    icon: 'camera',
    title: { zh: '相机', en: 'Xiaomi Camera' },
    description: {
      zh: '作用域：com.android.camera — 相机 6.8 Leica LCC UI、Xiaomi 18 解锁、原生焦段、水印库与快门声',
      en: 'Scope: com.android.camera — Camera 6.8 Leica LCC UI, Xiaomi 18 unlocks, native focal lengths, watermarks, and shutter sounds',
    },
    sections: [
      {
        id: 'camera-unlocks',
        title: { zh: '相机 6.8 功能解锁与原生焦段', en: 'Camera 6.8 Unlocks & Native Focal Lengths' },
        html: {
          zh: `
            <p>所需作用域：<code>com.android.camera</code>（核心实现：<code>Camera68Hooks</code>、<code>CameraLivePhotoHooks</code>、<code>leicaunlocker</code>）。</p>
            <ul>
              <li><strong>界面与机型特性解锁</strong>：适配相机 6.8，支持启用 Leica LCC UI、解锁 Xiaomi 18 系列相机功能、去除机型限制以及开启“一瞬”模式。</li>
              <li><strong>原生焦段配置</strong>：支持从设备预设库一键套用，或手动自定义各镜头原生焦段参数。</li>
            </ul>
          `,
          en: `
            <p>Required scope: <code>com.android.camera</code> (<code>Camera68Hooks</code>, <code>CameraLivePhotoHooks</code>, <code>leicaunlocker</code>).</p>
            <ul>
              <li><strong>UI & model unlocks</strong>: Compatible with Camera 6.8 for Leica LCC UI, Xiaomi 18-series unlocks, model-restriction removal, and instant capture modes.</li>
              <li><strong>Native focal lengths</strong>: Apply focal-length presets by device or configure custom values manually.</li>
            </ul>
          `,
        },
      },
      {
        id: 'camera-watermarks-shutter',
        title: { zh: '照片/视频水印库与自定义快门声', en: 'Watermark Library & Custom Shutter Sounds' },
        html: {
          zh: `
            <ul>
              <li><strong>水印自定义（<code>CameraWatermarkCatalogHooks</code>）</strong>：自定义水印品牌/机型文案与特殊尾缀；提供完整的照片与视频水印库，支持 ZIP 导入导出、解锁全部水印及去除前置摄像头水印限制。</li>
              <li><strong>自定义快门声（<code>CameraShutterHooks</code>）</strong>：支持导入本地音频文件作为快门声，或直接浏览在线快门声预设库试听并下载应用。</li>
            </ul>
          `,
          en: `
            <ul>
              <li><strong>Watermark library (<code>CameraWatermarkCatalogHooks</code>)</strong>: Customize brand/model text and suffixes; manage photo and video watermarks with ZIP import/export, unlock-all toggle, and front-camera restriction removal.</li>
              <li><strong>Custom shutter sounds (<code>CameraShutterHooks</code>)</strong>: Import local audio files or audition and download online shutter-sound presets.</li>
            </ul>
          `,
        },
      },
    ],
  },
  {
    id: 'features-gallery',
    groupId: 'features',
    icon: 'gallery',
    title: { zh: '相册与相册编辑', en: 'Gallery & Media Editor' },
    description: {
      zh: '作用域：com.miui.gallery、com.hyper.gallery.plugin、com.miui.mediaeditor',
      en: 'Scopes: com.miui.gallery, com.hyper.gallery.plugin, com.miui.mediaeditor',
    },
    sections: [
      {
        id: 'gallery-editor-unlocks',
        title: { zh: '相册水印与 Xiaomi 18 编辑能力解锁', en: 'Gallery Watermarks & Xiaomi 18 Editor Unlocks' },
        html: {
          zh: `
            <p>所需作用域：<code>com.miui.gallery</code>、<code>com.hyper.gallery.plugin</code>、<code>com.miui.mediaeditor</code>（核心实现：<code>MediaEditorHooks</code>、<code>MediaEditorAppearanceHooks</code>）。</p>
            <ul>
              <li><strong>扩展水印解锁</strong>：在相册与小米相册-编辑中解锁更多机型专属照片水印。</li>
              <li><strong>Xiaomi 18 系列编辑工具</strong>：开放 Xiaomi 18 系列相册编辑特性与界面外观增强（实际可用性取决于设备上安装的相册与媒体编辑器版本）。</li>
            </ul>
          `,
          en: `
            <p>Required scopes: <code>com.miui.gallery</code>, <code>com.hyper.gallery.plugin</code>, <code>com.miui.mediaeditor</code> (<code>MediaEditorHooks</code>, <code>MediaEditorAppearanceHooks</code>).</p>
            <ul>
              <li><strong>Extended watermarks</strong>: Unlock additional device-exclusive photo watermarks across Gallery and Media Editor.</li>
              <li><strong>Xiaomi 18 editing tools</strong>: Unlock Xiaomi 18-series editing capabilities and appearance tweaks (availability depends on installed app versions).</li>
            </ul>
          `,
        },
      },
    ],
  },
  {
    id: 'features-xiaoai',
    groupId: 'features',
    icon: 'xiaoai',
    title: { zh: '超级小爱与超级小爱输入法', en: 'Super XiaoAi & Input Method' },
    description: {
      zh: '作用域：com.miui.voiceassist、com.xiaomi.type、com.miui.phrase',
      en: 'Scopes: com.miui.voiceassist, com.xiaomi.type, com.miui.phrase',
    },
    sections: [
      {
        id: 'xiaoai-voice-ime',
        title: { zh: '悬浮框柔光玻璃与输入法定制', en: 'Floating Input Glass & IME Customization' },
        html: {
          zh: `
            <p>所需作用域：<code>com.miui.voiceassist</code>、<code>com.xiaomi.type</code>、<code>com.miui.phrase</code>（核心包：<code>xiaoaihook</code>）。</p>
            <ul>
              <li><strong>超级小爱悬浮输入框（<code>com.miui.voiceassist</code>）</strong>：为悬浮输入框添加柔光玻璃材质，支持独立调节模糊、透明度与光学参数。</li>
              <li><strong>输入法限制移除（<code>com.xiaomi.type</code> / <code>com.miui.phrase</code>）</strong>：移除超级小爱输入法的部分黑名单、剪贴板、AI 与语音安全限制。</li>
              <li><strong>输入法玻璃外观</strong>：精细调节键盘玻璃外观、配色、圆角半径、背景透明度与模糊半径。</li>
            </ul>
          `,
          en: `
            <p>Required scopes: <code>com.miui.voiceassist</code>, <code>com.xiaomi.type</code>, <code>com.miui.phrase</code> (<code>xiaoaihook</code>).</p>
            <ul>
              <li><strong>Super XiaoAi floating input (<code>com.miui.voiceassist</code>)</strong>: Applies soft-glass material with independent parameter tuning.</li>
              <li><strong>IME restriction removal (<code>com.xiaomi.type</code> / <code>com.miui.phrase</code>)</strong>: Removes selected blacklist, clipboard, AI, and voice safety restrictions.</li>
              <li><strong>Keyboard glass appearance</strong>: Customize glass tint, corner radius, opacity, and blur radius.</li>
            </ul>
          `,
        },
      },
    ],
  },
  {
    id: 'features-securitycenter',
    groupId: 'features',
    icon: 'battery',
    title: { zh: '手机管家（侧边栏与电池）', en: 'Security (Sidebar & Battery)' },
    description: {
      zh: '作用域：com.miui.securitycenter — 侧边栏双列柔光玻璃、视频工具箱温控与完整电池信息',
      en: 'Scope: com.miui.securitycenter — Two-column soft-glass Sidebar, video toolbox thermal limit, and full battery stats',
    },
    sections: [
      {
        id: 'securitycenter-sidebar',
        title: { zh: '侧边栏与视频工具箱', en: 'Sidebar & Video Toolbox' },
        html: {
          zh: `
            <p>所需作用域：<code>com.miui.securitycenter</code>（<code>SidebarHooks</code>、<code>SidebarAppearanceHooks</code>、<code>SidebarIconCountHooks</code>、<code>SidebarShapeHooks</code>、<code>VideoToolboxHooks</code>）。</p>
            <ul>
              <li><strong>统一柔光玻璃材质</strong>：统一侧边栏各卡片的柔光玻璃材质，支持独立调参或跟随全局参数。</li>
              <li><strong>双列应用图标与排版</strong>：支持双列图标布局、自定义图标数量、列间距、卡片圆角及宽高与图标缩放；可将展开全部应用按钮替换为胶囊形状，并优化双列展开动画。</li>
              <li><strong>视频工具箱温控</strong>：提供视频工具箱温度限制调整选项。</li>
            </ul>
          `,
          en: `
            <p>Required scope: <code>com.miui.securitycenter</code> (<code>SidebarHooks</code>, <code>SidebarAppearanceHooks</code>, <code>SidebarIconCountHooks</code>, <code>SidebarShapeHooks</code>, <code>VideoToolboxHooks</code>).</p>
            <ul>
              <li><strong>Unified Soft Glass</strong>: Unifies soft-glass materials across Sidebar cards with independent or global tuning.</li>
              <li><strong>Two-column layout</strong>: Two-column app grid, custom icon count, column spacing, card corners, scale, capsule expand button, and smoother dual-column animations.</li>
              <li><strong>Video toolbox thermal limit</strong>: Adjust the temperature threshold for Video Toolbox features.</li>
            </ul>
          `,
        },
      },
      {
        id: 'securitycenter-battery',
        title: { zh: '省电与电池增强', en: 'Power & Battery Enhancements' },
        html: {
          zh: `
            <p>核心实现：<code>PowerBatteryHooks</code>、<code>PowerBatteryInfoHooks</code>。</p>
            <ul>
              <li>在省电与电池页面显示实时电池温度、电池健康百分比、更多电池硬件信息与完整耗电统计。</li>
              <li>在兼容设备上开放无线充电、低温续航及其他隐藏充电选项。</li>
            </ul>
          `,
          en: `
            <p>Implementation: <code>PowerBatteryHooks</code>, <code>PowerBatteryInfoHooks</code>.</p>
            <ul>
              <li>Display live battery temperature, health percentage, extended battery telemetry, and full power-consumption stats.</li>
              <li>Expose wireless charging, low-temperature endurance, and additional charging options on compatible devices.</li>
            </ul>
          `,
        },
      },
    ],
  },
  {
    id: 'features-dialer',
    groupId: 'features',
    icon: 'dialer',
    title: { zh: '拨号与通话', en: 'Dialer & Calls' },
    description: {
      zh: '作用域：com.android.contacts — 拨号盘背景模糊、透明度、边框与圆角自定义',
      en: 'Scope: com.android.contacts — Dialpad backdrop blur, opacity, border, and corner customization',
    },
    sections: [
      {
        id: 'dialer-customization',
        title: { zh: '拨号盘玻璃外观定制', en: 'Dialpad Glass Appearance' },
        html: {
          zh: `
            <p>所需作用域：<code>com.android.contacts</code>（<code>ContactsDialerHooks</code>、<code>ContactsDialerBackgroundDrawable</code>）。</p>
            <ul>
              <li>自定义拨号盘背景模糊半径与背景不透明度。</li>
              <li>精细调整拨号盘边框宽度、边框透明度以及圆角偏移量。</li>
            </ul>
          `,
          en: `
            <p>Required scope: <code>com.android.contacts</code> (<code>ContactsDialerHooks</code>, <code>ContactsDialerBackgroundDrawable</code>).</p>
            <ul>
              <li>Customize dialpad background blur radius and opacity.</li>
              <li>Fine-tune dialpad border width, border opacity, and corner radius offset.</li>
            </ul>
          `,
        },
      },
    ],
  },
  {
    id: 'features-portal',
    groupId: 'features',
    icon: 'portal',
    title: { zh: '传送门', en: 'Content Extension (Portal)' },
    description: {
      zh: '作用域：com.miui.contentextension — 传送门柔光玻璃材质、悬浮尺寸与本地中日英 OCR 增强',
      en: 'Scope: com.miui.contentextension — Portal soft-glass material, floating geometry, and local CJK/EN OCR',
    },
    sections: [
      {
        id: 'portal-ui-ocr',
        title: { zh: '传送门外观与本地 OCR 识别增强', en: 'Portal Appearance & Local OCR' },
        html: {
          zh: `
            <p>所需作用域：<code>com.miui.contentextension</code>（<code>PortalHooks</code>、<code>PortalOcrHooks</code>）。</p>
            <ul>
              <li><strong>材质与尺寸</strong>：自定义传送门柔光玻璃材质（独立参数或跟随全局）、圆角、展开态高度、悬浮态整体与图标大小，支持移除全屏半透明遮罩并保持开发者模式常驻。</li>
              <li><strong>本地 Tesseract OCR 增强</strong>：内置中日英文本识别增强引擎，支持在模块应用内下载、管理与删除本地 OCR 语言模型（启用增强识别前需先完成模型下载）。</li>
            </ul>
          `,
          en: `
            <p>Required scope: <code>com.miui.contentextension</code> (<code>PortalHooks</code>, <code>PortalOcrHooks</code>).</p>
            <ul>
              <li><strong>Appearance & layout</strong>: Configure soft-glass material (independent or global), corners, expanded height, floating overall/icon scale, scrim removal, and persistent developer mode.</li>
              <li><strong>Local Tesseract OCR</strong>: Enhances Chinese, Japanese, and English text recognition with in-app local model downloading, management, and deletion.</li>
            </ul>
          `,
        },
      },
    ],
  },
  {
    id: 'features-screenshot',
    groupId: 'features',
    icon: 'screenshot',
    title: { zh: '截屏', en: 'Screenshot' },
    description: {
      zh: '作用域：com.miui.screenshot — 快速/任意界面截屏、隐藏状态栏/超级岛与背屏带壳截图',
      en: 'Scope: com.miui.screenshot — Quick/anywhere screenshot, status-bar/island hiding, and rear-screen shells',
    },
    sections: [
      {
        id: 'screenshot-features',
        title: { zh: '截屏增强与背屏带壳截图', en: 'Screenshot Enhancements & Rear-Screen Shells' },
        html: {
          zh: `
            <p>所需作用域：<code>com.miui.screenshot</code>（<code>ScreenshotHooks</code>）。</p>
            <ul>
              <li><strong>快速与任意界面截屏</strong>：解除部分受保护界面的截屏限制并加快截屏响应。</li>
              <li><strong>自动隐藏状态栏与超级岛</strong>：截屏时自动隐藏顶部状态栏，并可选择同时隐藏超级岛以获得干净画面。</li>
              <li><strong>背屏带壳截图自定义</strong>：自定义截屏应用的背屏聚焦版与完整版带壳样式，支持图片或 ZIP 压缩包导入、实时预览、命名保存与应用，以及 PNG 图片导出。</li>
            </ul>
          `,
          en: `
            <p>Required scope: <code>com.miui.screenshot</code> (<code>ScreenshotHooks</code>).</p>
            <ul>
              <li><strong>Quick & anywhere capture</strong>: Faster screenshot trigger and bypassing selected screenshot restrictions.</li>
              <li><strong>Clean capture</strong>: Automatically hide the status bar during screenshots, with an option to also hide Super Island.</li>
              <li><strong>Rear-screen screenshot shells</strong>: Customize focus and full rear-screen shells with image/ZIP import, live preview, named presets, and PNG export.</li>
            </ul>
          `,
        },
      },
    ],
  },
  {
    id: 'features-screenrecorder',
    groupId: 'features',
    icon: 'screenRecorder',
    title: { zh: '屏幕录制', en: 'Screen Recorder' },
    description: {
      zh: '作用域：com.miui.screenrecorder — 高帧率、高码率录制选项与自定义输出目录',
      en: 'Scope: com.miui.screenrecorder — Extra frame-rate/bitrate presets and custom output paths',
    },
    sections: [
      {
        id: 'screenrecorder-features',
        title: { zh: '录制参数与输出路径自定义', en: 'Recording Quality & Output Directory' },
        html: {
          zh: `
            <p>所需作用域：<code>com.miui.screenrecorder</code>。</p>
            <ul>
              <li><strong>高帧率与高码率</strong>：在系统屏幕录制设置中增加更多高帧率与高码率档位选项。</li>
              <li><strong>自定义输出目录</strong>：自由指定录屏文件的保存路径，便于统一归档管理。</li>
            </ul>
          `,
          en: `
            <p>Required scope: <code>com.miui.screenrecorder</code>.</p>
            <ul>
              <li><strong>Higher frame rates & bitrates</strong>: Adds extra frame-rate and bitrate options to the system recorder settings.</li>
              <li><strong>Custom output path</strong>: Choose a custom directory for saved screen recordings.</li>
            </ul>
          `,
        },
      },
    ],
  },
  {
    id: 'features-smartcard',
    groupId: 'features',
    icon: 'smartCard',
    title: { zh: '小米智能卡', en: 'Xiaomi Smart Card' },
    description: {
      zh: '作用域：com.miui.tsmclient（钱包入口联动需 com.mipay.wallet）',
      en: 'Scope: com.miui.tsmclient (pair with com.mipay.wallet for Mi Wallet entry sync)',
    },
    sections: [
      {
        id: 'smartcard-custom',
        title: { zh: '交通卡与门禁卡卡面自定义', en: 'Custom Transit & Access Card Artwork' },
        html: {
          zh: `
            <p>所需作用域：<code>com.miui.tsmclient</code>（核心实现：<code>MiSmartCardHooks</code>；同步至小米钱包入口需额外勾选 <code>com.mipay.wallet</code>）。</p>
            <ul>
              <li><strong>卡面导入与导出</strong>：支持通过本地图片或 ZIP 压缩包导入、预览和导出自定义交通卡与门禁卡卡面。</li>
              <li><strong>视觉微调与多处同步</strong>：可调节卡面圆角与色彩，并同步应用到智能卡列表及小米钱包的相关入口卡片。</li>
            </ul>
          `,
          en: `
            <p>Required scope: <code>com.miui.tsmclient</code> (<code>MiSmartCardHooks</code>; add <code>com.mipay.wallet</code> to sync with Mi Wallet cards).</p>
            <ul>
              <li><strong>Artwork import/export</strong>: Import, preview, and export custom transit and access card faces via images or ZIP archives.</li>
              <li><strong>Visual tuning & sync</strong>: Adjust corner radius and colors, synced across both Smart Card lists and Mi Wallet entry cards.</li>
            </ul>
          `,
        },
      },
    ],
  },
  {
    id: 'features-mishare',
    groupId: 'features',
    icon: 'mishare',
    title: { zh: '小米互传', en: 'MiShare' },
    description: {
      zh: '作用域：com.miui.mishare.connectivity — 强制启用隔空投送 (AirDrop) 可用性检查',
      en: 'Scope: com.miui.mishare.connectivity — Override AirDrop availability checks',
    },
    sections: [
      {
        id: 'mishare-airdrop',
        title: { zh: '隔空投送可用性检查覆盖', en: 'AirDrop Availability Override' },
        html: {
          zh: `
            <p>所需作用域：<code>com.miui.mishare.connectivity</code>（<code>AirDropSettings</code>）。</p>
            <ul>
              <li>强制启用小米互传中的隔空投送（AirDrop）可用性检查，使界面入口保持可见。</li>
            </ul>
            <div class="callout">
              <div class="callout-title">兼容性提示</div>
              <p>实际文件传输仍依赖系统底层组件、无线硬件能力及对端设备支持。</p>
            </div>
          `,
          en: `
            <p>Required scope: <code>com.miui.mishare.connectivity</code> (<code>AirDropSettings</code>).</p>
            <ul>
              <li>Overrides AirDrop availability checks inside MiShare so the option remains exposed.</li>
            </ul>
            <div class="callout">
              <div class="callout-title">Compatibility Note</div>
              <p>Actual file transfers still depend on system components, hardware support, and the receiving device.</p>
            </div>
          `,
        },
      },
    ],
  },
  {
    id: 'features-gms',
    groupId: 'features',
    icon: 'gms',
    title: { zh: 'Google Play 服务', en: 'Google Play Services' },
    description: {
      zh: '作用域：com.google.android.gms — 解除国行 GMS 限制、扩展选项与 Quick Share 超级岛联动',
      en: 'Scope: com.google.android.gms — Lift China-region GMS limits, extra Google options, and Quick Share Super Island',
    },
    sections: [
      {
        id: 'gms-features',
        title: { zh: '国行 GMS 解锁与 Quick Share 接入', en: 'China GMS Unlocks & Quick Share' },
        html: {
          zh: `
            <p>所需作用域：<code>com.google.android.gms</code>。</p>
            <ul>
              <li><strong>解除国行 GMS 限制</strong>：解除部分国行系统对 Google Play 服务与相关框架能力的限制，并在设置中提供 Google 服务扩展选项。</li>
              <li><strong>Quick Share 接入超级岛</strong>：配合 <code>com.android.systemui</code> 将 Google Quick Share（快传）传输状态无缝接入小米超级岛。</li>
            </ul>
          `,
          en: `
            <p>Required scope: <code>com.google.android.gms</code>.</p>
            <ul>
              <li><strong>Lift China-region GMS limits</strong>: Removes selected regional restrictions on Google Play Services and exposes extended Google options.</li>
              <li><strong>Quick Share on Super Island</strong>: Pairs with <code>com.android.systemui</code> to display Google Quick Share transfer progress on Xiaomi Super Island.</li>
            </ul>
          `,
        },
      },
    ],
  },
  {
    id: 'features-joyose',
    groupId: 'features',
    icon: 'joyose',
    title: { zh: 'Joyose', en: 'Joyose' },
    description: {
      zh: '作用域：com.xiaomi.joyose — 开放游戏 GPU 设置入口与实验性云控拦截',
      en: 'Scope: com.xiaomi.joyose — Game GPU settings entry and experimental cloud-task blocking',
    },
    sections: [
      {
        id: 'joyose-features',
        title: { zh: '游戏 GPU 设置与云控', en: 'Game GPU Settings & Cloud Control' },
        html: {
          zh: `
            <p>所需作用域：<code>com.xiaomi.joyose</code>（<code>joyose</code> / <code>cloudcontrol</code>）。</p>
            <ul>
              <li><strong>游戏 GPU 设置入口</strong>：通过 Joyose 开放隐藏的游戏 GPU 详细调节入口。</li>
              <li><strong>实验性云控拦截</strong>：位于“其他 → 云控”（默认关闭，首次启用需确认安全提示），可拦截 Joyose 的云端任务同步。</li>
            </ul>
          `,
          en: `
            <p>Required scope: <code>com.xiaomi.joyose</code> (<code>joyose</code> / <code>cloudcontrol</code>).</p>
            <ul>
              <li><strong>Game GPU settings</strong>: Exposes hidden game GPU configuration entries via Joyose.</li>
              <li><strong>Experimental cloud-task blocking</strong>: Located under Other -> Cloud control (off by default, confirmation required) to block Joyose cloud-task synchronization.</li>
            </ul>
          `,
        },
      },
    ],
  },
  {
    id: 'features-experimental',
    groupId: 'features',
    icon: 'security',
    title: { zh: '实验性功能（环境检测、隐私与云控）', en: 'Experimental (Environment, Privacy & Cloud)' },
    description: {
      zh: '作用域：com.xiaomi.trustservice、com.mobiletools.systemhelper、com.miui.guardprovider、com.android.htmlviewer',
      en: 'Scopes: com.xiaomi.trustservice, com.mobiletools.systemhelper, com.miui.guardprovider, com.android.htmlviewer',
    },
    sections: [
      {
        id: 'experimental-controls',
        title: { zh: '安全确认机制与分项控制', en: 'Confirmation Flow & Per-Module Controls' },
        html: {
          zh: `
            <div class="callout callout--warn">
              <div class="callout-title">默认关闭 · 启用前需依次确认页面提示</div>
              <p>所有实验性功能默认关闭，首次启用前需依次阅读并确认应用内风险提示，且需勾选对应作用域；不保证对所有应用或系统版本产生一致效果。</p>
            </div>
            <ul>
              <li><strong>环境检测（<code>trustservice</code> / <code>securitycenter</code>）</strong>：位于“其他 → 环境检测”，提供总开关以及小米信任服务（<code>com.xiaomi.trustservice</code>）、手机管家（<code>com.miui.securitycenter</code>）相关检测调整。</li>
              <li><strong>预装隐私拦截（<code>privacy</code>）</strong>：面向系统助手（<code>com.mobiletools.systemhelper</code>）与系统安全组件（<code>com.miui.guardprovider</code>），分别控制上报端点、应用清单与使用统计、设备与 SIM 标识，以及录屏/录音采集拦截。</li>
              <li><strong>HTML 查看器云控拦截（<code>htmlviewer</code> / <code>cloudcontrol</code>）</strong>：位于“其他 → 云控”，拦截 <code>com.android.htmlviewer</code> 的云端任务同步。</li>
            </ul>
          `,
          en: `
            <div class="callout callout--warn">
              <div class="callout-title">Off by Default · Confirmation Required</div>
              <p>All experimental features default to off, require confirming on-screen notices before first use, and require enabling their corresponding scopes.</p>
            </div>
            <ul>
              <li><strong>Environment detection (<code>trustservice</code> / <code>securitycenter</code>)</strong>: Under Other -> Environment detection with a master switch and per-service controls for <code>com.xiaomi.trustservice</code> and <code>com.miui.securitycenter</code>.</li>
              <li><strong>Preinstalled privacy blocking (<code>privacy</code>)</strong>: Targets <code>com.mobiletools.systemhelper</code> and <code>com.miui.guardprovider</code> with separate toggles for report endpoints, app inventory/usage stats, device/SIM IDs, and screen/audio capture.</li>
              <li><strong>HTML Viewer cloud control (<code>htmlviewer</code> / <code>cloudcontrol</code>)</strong>: Under Other -> Cloud control to block cloud-task synchronization in <code>com.android.htmlviewer</code>.</li>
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
            <p>核心包：<code>btm.m.liquidglass</code>（<code>AppBottomNavHooks</code>、<code>GlassNavigation</code>、<code>NavigationSlideTransition</code>）。</p>
            <ul>
              <li><strong>4 种导航风格</strong>：液态玻璃（Liquid Glass）、HyperOS 底部导航栏（基于 MIUIX <code>GlassNavigationBar</code> 悬浮玻璃胶囊与独立按钮）、HyperOS 悬浮与 HarmonyOS 悬浮样式。</li>
              <li><strong>高精度逐应用调节</strong>：三种悬浮样式支持逐应用独立调节宽高缩放（<code>-100.00%</code> 至 <code>100.00%</code>，精度 <code>0.01%</code>）、垂直偏移及圆角（<code>-96</code> 直角至 <code>0</code> 默认胶囊，背景与选中胶囊同步变化）。</li>
              <li><strong>光学材质与专享选项</strong>：支持全局配方与单应用独立覆盖（模糊、不透明度、折射、高光、色散）并可同步至模块自身导航栏；支持小红书独立发布按钮、Reddit 独立创建按钮、微信头像圆角、小米钱包标签筛选、小米运动健康移除 10 分钟表盘试用限制，以及 Reddit 与拼多多滑动进出动画。</li>
              <li><strong>管理体验</strong>：提供列表与 iOS 风格网格视图切换，主列表仅展示已安装应用及版本名，未安装应用归入独立展示页；支持停用指定应用适配并随时恢复。</li>
            </ul>
          `,
          en: `
            <p>Core package: <code>btm.m.liquidglass</code> (<code>AppBottomNavHooks</code>, <code>GlassNavigation</code>, <code>NavigationSlideTransition</code>).</p>
            <ul>
              <li><strong>4 navigation styles</strong>: Liquid Glass, HyperOS Bottom Bar (MIUIX <code>GlassNavigationBar</code> floating pill + separate action button), HyperOS Floating, and HarmonyOS Floating.</li>
              <li><strong>Precision per-app tuning</strong>: Independent width/height scaling (<code>-100.00%</code> to <code>100.00%</code> at <code>0.01%</code> precision), vertical offset, and corner radius (<code>-96</code> square to <code>0</code> pill) with synchronized selection pill.</li>
              <li><strong>Optics & app-specific extras</strong>: Global recipe with per-app overrides (blur, opacity, refraction, highlight, dispersion) optionally synced to HyperChanger itself; Xiaohongshu publish button, Reddit create button, WeChat avatar corners, Mi Wallet tab filtering, Mi Fitness 10-minute watch-face trial removal, and slide animations for Reddit & Pinduoduo.</li>
              <li><strong>Management UI</strong>: Switch between list and iOS-style grid views; installed apps show version names while uninstalled apps move to a separate list, with per-app disable/restore controls.</li>
            </ul>
          `,
        },
      },
      {
        id: 'nav-supported-apps',
        title: { zh: '已适配的 22 款应用与基线版本', en: '22 Supported Apps & Baselines' },
        html: {
          zh: `
            <p>适配分析基于招商银行 <code>14.4.6</code>、美团 <code>12.68.202</code>、美团外卖 <code>8.85.1</code> 等版本；目标应用更新后需重新验证。</p>
            <div class="table-wrap">
              <table class="doc-table">
                <thead><tr><th>应用</th><th>包名</th><th>专享 / 备注</th></tr></thead>
                <tbody>
                  <tr><td>QQ</td><td><code>com.tencent.mobileqq</code></td><td>自定义样式、标签与配色</td></tr>
                  <tr><td>微信</td><td><code>com.tencent.mm</code></td><td>附带微信头像圆角与聊天材质选项</td></tr>
                  <tr><td>支付宝</td><td><code>com.eg.android.AlipayGphone</code></td><td>底部导航栏适配</td></tr>
                  <tr><td>京东</td><td><code>com.jingdong.app.mall</code></td><td>底部导航栏适配</td></tr>
                  <tr><td>拼多多</td><td><code>com.xunmeng.pinduoduo</code></td><td>支持滑动进出动画</td></tr>
                  <tr><td>美团</td><td><code>com.sankuai.meituan</code></td><td>基线 <code>12.68.202</code></td></tr>
                  <tr><td>美团外卖</td><td><code>com.sankuai.meituan.takeoutnew</code></td><td>基线 <code>8.85.1</code></td></tr>
                  <tr><td>招商银行</td><td><code>cmb.pb</code></td><td>基线 <code>14.4.6</code></td></tr>
                  <tr><td>小红书</td><td><code>com.xingin.xhs</code></td><td>支持独立发布按钮</td></tr>
                  <tr><td>微博</td><td><code>com.sina.weibo</code></td><td>底部导航栏适配</td></tr>
                  <tr><td>Apple Music</td><td><code>com.apple.android.music</code></td><td>底部导航栏适配</td></tr>
                  <tr><td>腾讯会议</td><td><code>com.tencent.wemeet.app</code></td><td>底部导航栏适配</td></tr>
                  <tr><td>抖省省</td><td><code>com.ss.android.ugc.lifeservices</code></td><td>底部导航栏适配</td></tr>
                  <tr><td>瑞幸咖啡</td><td><code>com.lucky.luckyclient</code></td><td>底部导航栏适配</td></tr>
                  <tr><td>小米商城</td><td><code>com.xiaomi.shop</code></td><td>底部导航栏适配</td></tr>
                  <tr><td>小米钱包</td><td><code>com.mipay.wallet</code></td><td>标签筛选 + 智能卡卡面联动</td></tr>
                  <tr><td>小米运动健康</td><td><code>com.mi.health</code></td><td>移除表盘 10 分钟试用限制</td></tr>
                  <tr><td>Instagram</td><td><code>com.instagram.android</code></td><td>底部导航栏适配</td></tr>
                  <tr><td>Pinterest</td><td><code>com.pinterest</code></td><td>底部导航栏适配</td></tr>
                  <tr><td>Reddit</td><td><code>com.reddit.frontpage</code></td><td>独立创建按钮 + 滑动进出动画</td></tr>
                  <tr><td>X</td><td><code>com.twitter.android</code></td><td>底部导航栏适配</td></tr>
                  <tr><td>GitHub</td><td><code>com.github.android</code></td><td>底部导航栏适配</td></tr>
                </tbody>
              </table>
            </div>
          `,
          en: `
            <p>Baselines include China Merchants Bank <code>14.4.6</code>, Meituan <code>12.68.202</code>, and Meituan Waimai <code>8.85.1</code>; re-verification may be needed after target app updates.</p>
            <div class="table-wrap">
              <table class="doc-table">
                <thead><tr><th>App</th><th>Package ID</th><th>Extras / Baseline</th></tr></thead>
                <tbody>
                  <tr><td>QQ</td><td><code>com.tencent.mobileqq</code></td><td>Custom style, labels & colors</td></tr>
                  <tr><td>WeChat</td><td><code>com.tencent.mm</code></td><td>Avatar corner radius & chat material</td></tr>
                  <tr><td>Alipay</td><td><code>com.eg.android.AlipayGphone</code></td><td>Bottom navigation adaptation</td></tr>
                  <tr><td>JD.com</td><td><code>com.jingdong.app.mall</code></td><td>Bottom navigation adaptation</td></tr>
                  <tr><td>Pinduoduo</td><td><code>com.xunmeng.pinduoduo</code></td><td>Slide entry/exit animation</td></tr>
                  <tr><td>Meituan</td><td><code>com.sankuai.meituan</code></td><td>Baseline <code>12.68.202</code></td></tr>
                  <tr><td>Meituan Waimai</td><td><code>com.sankuai.meituan.takeoutnew</code></td><td>Baseline <code>8.85.1</code></td></tr>
                  <tr><td>China Merchants Bank</td><td><code>cmb.pb</code></td><td>Baseline <code>14.4.6</code></td></tr>
                  <tr><td>Xiaohongshu</td><td><code>com.xingin.xhs</code></td><td>Separate publish button</td></tr>
                  <tr><td>Weibo</td><td><code>com.sina.weibo</code></td><td>Bottom navigation adaptation</td></tr>
                  <tr><td>Apple Music</td><td><code>com.apple.android.music</code></td><td>Bottom navigation adaptation</td></tr>
                  <tr><td>Tencent Meeting</td><td><code>com.tencent.wemeet.app</code></td><td>Bottom navigation adaptation</td></tr>
                  <tr><td>DouShengSheng</td><td><code>com.ss.android.ugc.lifeservices</code></td><td>Bottom navigation adaptation</td></tr>
                  <tr><td>Luckin Coffee</td><td><code>com.lucky.luckyclient</code></td><td>Bottom navigation adaptation</td></tr>
                  <tr><td>Xiaomi Shop</td><td><code>com.xiaomi.shop</code></td><td>Bottom navigation adaptation</td></tr>
                  <tr><td>Mi Wallet</td><td><code>com.mipay.wallet</code></td><td>Tab filtering + Smart Card sync</td></tr>
                  <tr><td>Mi Fitness</td><td><code>com.mi.health</code></td><td>10-minute watch-face trial removal</td></tr>
                  <tr><td>Instagram</td><td><code>com.instagram.android</code></td><td>Bottom navigation adaptation</td></tr>
                  <tr><td>Pinterest</td><td><code>com.pinterest</code></td><td>Bottom navigation adaptation</td></tr>
                  <tr><td>Reddit</td><td><code>com.reddit.frontpage</code></td><td>Separate create button + slide animations</td></tr>
                  <tr><td>X</td><td><code>com.twitter.android</code></td><td>Bottom navigation adaptation</td></tr>
                  <tr><td>GitHub</td><td><code>com.github.android</code></td><td>Bottom navigation adaptation</td></tr>
                </tbody>
              </table>
            </div>
          `,
        },
      },
    ],
  },
];
