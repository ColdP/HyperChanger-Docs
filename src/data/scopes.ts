import type { ScopeEntry } from '../types';

export const SCOPES: ScopeEntry[] = [
  // Core System & UI
  {
    pkg: 'com.android.systemui',
    category: 'core',
    name: { zh: '系统界面', en: 'System UI' },
    summary: {
      zh: '通知中心、控制中心、超级岛、状态栏、锁屏时钟、小组件、音乐锁屏与全局手势条',
      en: 'Notification shade, Control Center, Super Island, status bar, lock-screen clock, widgets, music lockscreen, and gesture handle',
    },
  },
  {
    pkg: 'system',
    category: 'core',
    name: { zh: '系统框架', en: 'System Framework' },
    summary: {
      zh: '多小窗、强制小窗、记住小窗状态与位置、音量即时调节、强制深色、原生安装器与关闭 72 小时密码',
      en: 'Multi/forced freeform windows, remembered window state, instant volume, forced dark mode, native installer, and 72h PIN bypass',
    },
  },
  {
    pkg: 'miui.systemui.plugin',
    category: 'core',
    name: { zh: '系统界面插件', en: 'System UI Plugin' },
    summary: {
      zh: '控制中心磁贴网格、分组磁贴、经典控制中心、音量面板玻璃材质与布局参数',
      en: 'Control Center tile grid, tile groups, Classic Control Center, and volume panel glass material and layout',
    },
  },
  {
    pkg: 'com.miui.home',
    category: 'core',
    name: { zh: '系统桌面', en: 'System Launcher' },
    summary: {
      zh: 'HyperOS 4 Rust 桌面 Dock、文件夹增强 (8.01.02.9239)、桌面图标、弹簧启闭动画、小部件与最近任务',
      en: 'HyperOS 4 Rust Launcher Dock, folder enhancements (8.01.02.9239), icon overrides, spring animations, widgets, and recents',
    },
  },
  {
    pkg: 'com.miui.aod',
    category: 'appearance',
    name: { zh: '息屏显示', en: 'Always-On Display' },
    summary: {
      zh: '自定义锁屏时钟字体接入、解除息屏时钟玻璃与叠加材质 OTA 转换限制',
      en: 'Custom lock-screen clock fonts and removing OTA conversion limits on glass/overlay AOD clock materials',
    },
  },
  {
    pkg: 'com.miui.miwallpaper',
    category: 'appearance',
    name: { zh: '壁纸', en: 'Wallpaper' },
    summary: {
      zh: '趣味光栅动态壁纸、导出桌面与锁屏壁纸、景深壁纸包支持',
      en: 'Raster live wallpapers, home/lock wallpaper export, and HyperChanger depth-wallpaper packs',
    },
  },
  {
    pkg: 'com.android.thememanager',
    category: 'appearance',
    name: { zh: '主题壁纸', en: 'Themes' },
    summary: {
      zh: '应用全局主题后保留柔光玻璃、背屏壁纸数量上限与背屏主题授权冲突修复',
      en: 'Preserve soft-glass after global theme changes, rear-screen wallpaper count limits, and theme authorization conflict fixes',
    },
  },
  {
    pkg: 'com.miui.personalassistant',
    category: 'appearance',
    name: { zh: '智能助理（负一屏）', en: 'Personal Assistant (App Vault)' },
    summary: {
      zh: '负一屏自定义背景、移除或调整壁纸模糊、小部件白名单合并与柔光玻璃背景',
      en: 'Custom App Vault background, wallpaper blur tuning, widget whitelist merging, and soft-glass widget surfaces',
    },
  },

  // Settings, Rear Screen, Updater
  {
    pkg: 'com.android.settings',
    category: 'system_app',
    name: { zh: '设置', en: 'Settings' },
    summary: {
      zh: '设置首页双栏、标题栏渐变模糊、高级材质悬浮搜索、设备卡片 (ColorOS/样式 4)、解锁旧版控制中心样式',
      en: 'Dual-pane home, gradient title-bar blur, floating search bar, device cards (ColorOS / Style 4), and legacy Control Center unlock',
    },
  },
  {
    pkg: 'com.xiaomi.misettings',
    category: 'system_app',
    name: { zh: '小米设置', en: 'Xiaomi Settings' },
    summary: {
      zh: '解锁更多刷新率与自动锁屏选项等扩展系统设置项',
      en: 'Unlock additional refresh-rate and auto-lock options in Xiaomi extended settings',
    },
  },
  {
    pkg: 'com.android.updater',
    category: 'system_app',
    name: { zh: '系统更新', en: 'System Updater' },
    summary: {
      zh: '禁用更新、移除部分 OTA 限制、自定义版本号以及 ColorOS / iOS / One UI 更新界面风格',
      en: 'Disable updates, bypass selected OTA checks, custom version labels, and ColorOS / iOS / One UI updater themes',
    },
  },
  {
    pkg: 'com.xiaomi.subscreencenter',
    category: 'system_app',
    name: { zh: '背屏', en: 'Rear-Screen Center' },
    summary: {
      zh: '背屏 AI 解锁、自定义背屏应用、右侧左滑启动、Activity 强制背屏打开与背屏音乐控件',
      en: 'Rear-screen AI unlocks, custom rear apps, right-edge swipe launch, forced Activity launch, and music widget apps',
    },
  },
  {
    pkg: 'com.miui.misound',
    category: 'system_app',
    name: { zh: '小米声音', en: 'Xiaomi Sound' },
    summary: {
      zh: '兼容设备解锁 BOSE 调音方案与自定义音效徽标',
      en: 'Unlock BOSE tuning profiles and customize sound-effect badges on compatible devices',
    },
  },

  // Camera, Gallery, Media, XiaoAi, Input
  {
    pkg: 'com.android.camera',
    category: 'media',
    name: { zh: '相机', en: 'Xiaomi Camera' },
    summary: {
      zh: '相机 6.8 Leica LCC UI、Xiaomi 18 功能解锁、原生焦段、自定义照片/视频水印与快门声',
      en: 'Camera 6.8 Leica LCC UI, Xiaomi 18 unlocks, native focal lengths, custom photo/video watermarks, and shutter sounds',
    },
  },
  {
    pkg: 'com.miui.gallery',
    category: 'media',
    name: { zh: '相册', en: 'Xiaomi Gallery' },
    summary: {
      zh: '解锁相册扩展水印与 Xiaomi 18 系列相册特性',
      en: 'Unlock extended Gallery watermarks and Xiaomi 18-series gallery features',
    },
  },
  {
    pkg: 'com.hyper.gallery.plugin',
    category: 'media',
    name: { zh: '相册扩展插件', en: 'Hyper Gallery Plugin' },
    summary: {
      zh: '配合相册解锁扩展水印及编辑插件能力',
      en: 'Companion scope for extended Gallery watermark and plugin capabilities',
    },
  },
  {
    pkg: 'com.miui.mediaeditor',
    category: 'media',
    name: { zh: '小米相册-编辑', en: 'Media Editor' },
    summary: {
      zh: '解锁媒体编辑器水印与 Xiaomi 18 系列编辑工具',
      en: 'Unlock Media Editor watermarks and Xiaomi 18-series editing tools',
    },
  },
  {
    pkg: 'com.miui.voiceassist',
    category: 'media',
    name: { zh: '小爱语音', en: 'XiaoAi Voice' },
    summary: {
      zh: '为超级小爱悬浮输入框添加柔光玻璃材质并独立调参',
      en: 'Add soft-glass material with independent parameters to the Super XiaoAi floating input box',
    },
  },
  {
    pkg: 'com.xiaomi.type',
    category: 'media',
    name: { zh: '超级小爱输入法', en: 'Super XiaoAi Input Method' },
    summary: {
      zh: '移除部分黑名单、AI 与语音安全限制，调节输入法玻璃外观与圆角模糊',
      en: 'Remove selected blacklist, AI, and voice safety limits; tune keyboard glass appearance, corners, and blur',
    },
  },
  {
    pkg: 'com.miui.phrase',
    category: 'media',
    name: { zh: '剪切板与常用语', en: 'XiaoAi Phrases' },
    summary: {
      zh: '配合超级小爱输入法解除剪贴板相关限制',
      en: 'Companion scope for lifting clipboard restrictions in Super XiaoAi Input Method',
    },
  },

  // System Tools & Utilities
  {
    pkg: 'com.miui.securitycenter',
    category: 'system_app',
    name: { zh: '手机管家', en: 'Security' },
    summary: {
      zh: '侧边栏双列与柔光玻璃、视频工具箱温控调整、电池温度/健康/完整耗电统计与实验性环境检测',
      en: 'Two-column soft-glass Sidebar, video toolbox temperature limit, battery health/stats, and experimental environment checks',
    },
  },
  {
    pkg: 'com.android.contacts',
    category: 'system_app',
    name: { zh: '拨号与通话', en: 'Dialer and Calls' },
    summary: {
      zh: '自定义拨号盘背景模糊、不透明度、边框宽度与圆角偏移',
      en: 'Customize dialpad background blur, opacity, border width/opacity, and corner offset',
    },
  },
  {
    pkg: 'com.miui.contentextension',
    category: 'system_app',
    name: { zh: '传送门', en: 'Content Extension (Portal)' },
    summary: {
      zh: '传送门柔光玻璃材质、展开高度、去除遮罩、开发者模式常驻与本地中日英 OCR 增强',
      en: 'Portal soft-glass material, expanded height, scrim removal, persistent developer mode, and local CJK/EN OCR',
    },
  },
  {
    pkg: 'com.miui.screenrecorder',
    category: 'system_app',
    name: { zh: '屏幕录制', en: 'Screen Recorder' },
    summary: {
      zh: '增加高帧率与高码率录制选项并自定义输出目录',
      en: 'Add frame-rate and bitrate options and configure custom recording output paths',
    },
  },
  {
    pkg: 'com.miui.screenshot',
    category: 'system_app',
    name: { zh: '截屏', en: 'Screenshot' },
    summary: {
      zh: '快速截屏、任意界面截屏、截图自动隐藏状态栏与超级岛，以及背屏带壳截图自定义',
      en: 'Quick/anywhere screenshot, auto-hide status bar and Super Island, and custom rear-screen screenshot shells',
    },
  },
  {
    pkg: 'com.miui.tsmclient',
    category: 'system_app',
    name: { zh: '小米智能卡', en: 'Xiaomi Smart Card' },
    summary: {
      zh: '自定义交通卡与门禁卡卡面、圆角色彩及 ZIP 导入导出',
      en: 'Custom transit and access card artwork, corner/color tuning, and ZIP import/export',
    },
  },
  {
    pkg: 'com.miui.mishare.connectivity',
    category: 'system_app',
    name: { zh: '小米互传', en: 'MiShare' },
    summary: {
      zh: '强制启用小米互传中的隔空投送 (AirDrop) 可用性检查',
      en: 'Override MiShare AirDrop availability checks (actual transfers still depend on system and hardware)',
    },
  },
  {
    pkg: 'com.xiaomi.xmsf',
    category: 'system_app',
    name: { zh: '小米妙享服务', en: 'Xiaomi Interconnect Service' },
    summary: {
      zh: '焦点通知、超级岛白名单与跨端互联相关能力适配',
      en: 'Focus notifications, Super Island whitelist relaxation, and interconnect integration',
    },
  },
  {
    pkg: 'com.google.android.gms',
    category: 'system_app',
    name: { zh: 'Google Play 服务', en: 'Google Play Services' },
    summary: {
      zh: '解除国行 GMS 限制、Quick Share 快传接入超级岛与 Google 服务扩展选项',
      en: 'Lift China-region GMS limits, integrate Quick Share with Super Island, and expose extra Google options',
    },
  },
  {
    pkg: 'com.autonavi.minimap',
    category: 'system_app',
    name: { zh: '高德地图', en: 'AMap' },
    summary: {
      zh: '高德地图导航状态与锁屏胶囊联动显示',
      en: 'Integrate AMap turn-by-turn navigation with the lock-screen capsule',
    },
  },
  {
    pkg: 'com.netease.cloudmusic',
    category: 'system_app',
    name: { zh: '网易云音乐', en: 'NetEase Cloud Music' },
    summary: {
      zh: '在背屏显示屏 1 投放原生迷你播放器 (适配 9.5.37)',
      en: 'Launch native mini player on rear display 1 (baseline 9.5.37)',
    },
  },

  // Experimental Scopes
  {
    pkg: 'com.xiaomi.joyose',
    category: 'experimental',
    name: { zh: 'Joyose', en: 'Joyose' },
    summary: {
      zh: '开放游戏 GPU 设置入口；实验性云控任务同步拦截',
      en: 'Expose game GPU settings; experimental cloud-task sync blocking',
    },
  },
  {
    pkg: 'com.android.htmlviewer',
    category: 'experimental',
    name: { zh: 'HTML 查看器', en: 'HTML Viewer' },
    summary: {
      zh: '实验性云控任务同步拦截（默认关闭，需确认提示）',
      en: 'Experimental cloud-task sync blocking (off by default, confirmation required)',
    },
  },
  {
    pkg: 'com.xiaomi.trustservice',
    category: 'experimental',
    name: { zh: '小米信任服务', en: 'Xiaomi Trust Service' },
    summary: {
      zh: '实验性环境检测调整（默认关闭，需在“其他 → 环境检测”确认启用）',
      en: 'Experimental environment detection adjustments (off by default under Other -> Environment detection)',
    },
  },
  {
    pkg: 'com.mobiletools.systemhelper',
    category: 'experimental',
    name: { zh: '系统助手', en: 'System Helper' },
    summary: {
      zh: '实验性预装隐私拦截（上报端点、应用清单、设备与 SIM 标识、录屏录音采集）',
      en: 'Experimental preinstalled privacy blocking (report endpoints, app inventory, device/SIM IDs, screen/audio capture)',
    },
  },
  {
    pkg: 'com.miui.guardprovider',
    category: 'experimental',
    name: { zh: '系统安全组件', en: 'System Security Component' },
    summary: {
      zh: '实验性预装隐私拦截目标作用域（默认关闭，需确认提示）',
      en: 'Experimental preinstalled privacy blocking scope (off by default, confirmation required)',
    },
  },

  // App Bottom Navigation (22 Apps)
  { pkg: 'com.tencent.mobileqq', category: 'nav_app', name: { zh: 'QQ', en: 'QQ' }, summary: { zh: '应用底部导航适配（液态玻璃 / MIUIX 玻璃 / 悬浮样式）', en: 'Custom bottom navigation bar adaptation' } },
  { pkg: 'com.tencent.mm', category: 'nav_app', name: { zh: '微信', en: 'WeChat' }, summary: { zh: '应用底部导航适配，附带微信头像圆角专用选项', en: 'Custom bottom navigation with WeChat avatar corner option' } },
  { pkg: 'com.eg.android.AlipayGphone', category: 'nav_app', name: { zh: '支付宝', en: 'Alipay' }, summary: { zh: '应用底部导航适配', en: 'Custom bottom navigation bar adaptation' } },
  { pkg: 'com.jingdong.app.mall', category: 'nav_app', name: { zh: '京东', en: 'JD.com' }, summary: { zh: '应用底部导航适配', en: 'Custom bottom navigation bar adaptation' } },
  { pkg: 'com.xunmeng.pinduoduo', category: 'nav_app', name: { zh: '拼多多', en: 'Pinduoduo' }, summary: { zh: '应用底部导航适配与滑动进出动画', en: 'Custom bottom navigation with slide entry/exit animation' } },
  { pkg: 'com.sankuai.meituan', category: 'nav_app', name: { zh: '美团', en: 'Meituan' }, summary: { zh: '应用底部导航适配（适配基线 12.68.202）', en: 'Custom bottom navigation (baseline 12.68.202)' } },
  { pkg: 'com.sankuai.meituan.takeoutnew', category: 'nav_app', name: { zh: '美团外卖', en: 'Meituan Waimai' }, summary: { zh: '应用底部导航适配（适配基线 8.85.1）', en: 'Custom bottom navigation (baseline 8.85.1)' } },
  { pkg: 'cmb.pb', category: 'nav_app', name: { zh: '招商银行', en: 'China Merchants Bank' }, summary: { zh: '应用底部导航适配（适配基线 14.4.6）', en: 'Custom bottom navigation (baseline 14.4.6)' } },
  { pkg: 'com.xingin.xhs', category: 'nav_app', name: { zh: '小红书', en: 'Xiaohongshu' }, summary: { zh: '应用底部导航适配，支持独立发布按钮', en: 'Custom bottom navigation with separate publish button' } },
  { pkg: 'com.sina.weibo', category: 'nav_app', name: { zh: '微博', en: 'Weibo' }, summary: { zh: '应用底部导航适配', en: 'Custom bottom navigation bar adaptation' } },
  { pkg: 'com.apple.android.music', category: 'nav_app', name: { zh: 'Apple Music', en: 'Apple Music' }, summary: { zh: '应用底部导航适配', en: 'Custom bottom navigation bar adaptation' } },
  { pkg: 'com.tencent.wemeet.app', category: 'nav_app', name: { zh: '腾讯会议', en: 'Tencent Meeting' }, summary: { zh: '应用底部导航适配', en: 'Custom bottom navigation bar adaptation' } },
  { pkg: 'com.ss.android.ugc.lifeservices', category: 'nav_app', name: { zh: '抖省省', en: 'DouShengSheng' }, summary: { zh: '应用底部导航适配', en: 'Custom bottom navigation bar adaptation' } },
  { pkg: 'com.lucky.luckyclient', category: 'nav_app', name: { zh: '瑞幸咖啡', en: 'Luckin Coffee' }, summary: { zh: '应用底部导航适配', en: 'Custom bottom navigation bar adaptation' } },
  { pkg: 'com.xiaomi.shop', category: 'nav_app', name: { zh: '小米商城', en: 'Xiaomi Shop' }, summary: { zh: '应用底部导航适配', en: 'Custom bottom navigation bar adaptation' } },
  { pkg: 'com.mipay.wallet', category: 'nav_app', name: { zh: '小米钱包', en: 'Mi Wallet' }, summary: { zh: '应用底部导航适配、钱包标签筛选与智能卡入口卡面联动', en: 'Custom bottom navigation, tab filtering, and Smart Card entry sync' } },
  { pkg: 'com.mi.health', category: 'nav_app', name: { zh: '小米运动健康', en: 'Mi Fitness' }, summary: { zh: '应用底部导航适配，并移除表盘 10 分钟试用限制', en: 'Custom bottom navigation and 10-minute watch-face trial removal' } },
  { pkg: 'com.instagram.android', category: 'nav_app', name: { zh: 'Instagram', en: 'Instagram' }, summary: { zh: '应用底部导航适配', en: 'Custom bottom navigation bar adaptation' } },
  { pkg: 'com.pinterest', category: 'nav_app', name: { zh: 'Pinterest', en: 'Pinterest' }, summary: { zh: '应用底部导航适配', en: 'Custom bottom navigation bar adaptation' } },
  { pkg: 'com.reddit.frontpage', category: 'nav_app', name: { zh: 'Reddit', en: 'Reddit' }, summary: { zh: '应用底部导航适配、独立创建按钮与滑动动画', en: 'Custom bottom navigation with separate create button and slide animations' } },
  { pkg: 'com.twitter.android', category: 'nav_app', name: { zh: 'X', en: 'X' }, summary: { zh: '应用底部导航适配', en: 'Custom bottom navigation bar adaptation' } },
  { pkg: 'com.github.android', category: 'nav_app', name: { zh: 'GitHub', en: 'GitHub' }, summary: { zh: '应用底部导航适配', en: 'Custom bottom navigation bar adaptation' } },
];
