import type { DocPage } from '../types';

export const LEGAL_DOCS: DocPage[] = [
  {
    "id": "user-agreement",
    "groupId": "legal",
    "icon": "document",
    "title": {
      "zh": "用户协议",
      "en": "User Agreement"
    },
    "description": {
      "zh": "HyperChanger 用户协议完整正文（同步自应用内置 legal/zh/user_agreement.txt）。",
      "en": "Full text of the HyperChanger User Agreement (synced from in-app legal/en/user_agreement.txt)."
    },
    "sections": [
      {
        "id": "user-agreement-overview",
        "title": {
          "zh": "总则与生效日期",
          "en": "Overview & Effective Date"
        },
        "html": {
          "zh": "<p>生效日期：2026年11月1日</p>\n<p>最近修订：2026年11月13日</p>\n<p>欢迎使用 HyperChanger（以下简称“本软件”）。HyperChanger 是面向小米 HyperOS 4 的开源 Xposed 模块（适配 Vector、LSPosed 等兼容框架），用于调整系统界面及相关应用的外观与行为。启用模块前，请先阅读本协议、《免责声明》与《隐私政策》，了解兼容性要求、数据处理方式与设备风险。</p>",
          "en": "<p>Effective date: November 1, 2026</p>\n<p>Last revised: November 13, 2026</p>\n<p>Welcome to HyperChanger (&quot;the software&quot;), an open-source Xposed module for Xiaomi HyperOS 4 (compatible with Vector, LSPosed, and similar frameworks) designed to customize the appearance and behavior of the system UI and supported apps. Before enabling the module, please read this Agreement, the Disclaimer, and the Privacy Policy to understand compatibility requirements, data handling, and device risks.</p>"
        }
      },
      {
        "id": "user-agreement-sec-1",
        "title": {
          "zh": "1. 确认与使用",
          "en": "1. Acceptance and Usage"
        },
        "html": {
          "zh": "<p>1.1 在首次引导页勾选同意并输入验证码，表示你已阅读并理解上述文档。如果你不同意相关条款，请勿在模块管理器中启用本模块；若已启用，请先停用再按需卸载。</p>\n<p>1.2 仅安装本应用并不会自动开启全部功能。模块是否生效取决于框架运行状态、已勾选的作用域以及各项功能开关；部分设置修改后需要重启对应目标进程或设备。</p>",
          "en": "<p>1.1 Checking the agreement box and entering the verification code during onboarding confirms that you have read and understood these documents. If you do not agree to the terms, do not enable the module in your manager; if it is already active, disable it first and then uninstall it if needed.</p>\n<p>1.2 Installing the app does not automatically enable all features. Whether hooks take effect depends on the framework connection status, selected scopes, and individual feature toggles; some settings require restarting the target app or rebooting the device.</p>"
        }
      },
      {
        "id": "user-agreement-sec-2",
        "title": {
          "zh": "2. 运行环境与安全须知",
          "en": "2. Environment and Safe Operation"
        },
        "html": {
          "zh": "<p>2.1 本软件主要面向特定的 HyperOS 4（Android 17）系统构建适配，无法保证兼容所有机型、地区版本、测试版或后续系统更新。MIUI、HyperOS 1–3、其他品牌系统、AOSP 及未经验证的第三方 ROM 均不在支持范围内。</p>\n<p>2.2 使用模块功能需要 Root 权限及兼容的 Xposed 框架，通常涉及解锁 Bootloader。请确保你熟悉作用域管理、数据备份、停用模块与恢复设备的方法；如果无法独立处理启动异常或系统崩溃，请勿启用模块。</p>\n<p>2.3 请仅勾选实际需要的作用域。修改关键系统选项或升级系统前，建议提前备份重要数据并在更新后重新确认适配情况；遇到异常时，可先关闭对应功能或停用模块再排查原因。</p>",
          "en": "<p>2.1 The software is primarily built and tested for specific HyperOS 4 (Android 17) builds. Compatibility is not guaranteed across all devices, regional variants, beta releases, or future system updates. MIUI, HyperOS 1–3, other OEM systems, AOSP, and unverified custom ROMs are not supported.</p>\n<p>2.2 Module features require root access and a compatible Xposed framework, which generally involves unlocking the bootloader. Make sure you know how to manage scopes, back up data, disable modules, and recover your device. Do not enable the module if you cannot handle startup failures or crashes on your own.</p>\n<p>2.3 Enable only the scopes you actually need. Back up important data before modifying critical system options or installing system updates, and recheck compatibility afterward. If issues occur, disable the affected feature or module before troubleshooting.</p>"
        }
      },
      {
        "id": "user-agreement-sec-3",
        "title": {
          "zh": "3. 开源许可与商标说明",
          "en": "3. Open-Source License and Trademarks"
        },
        "html": {
          "zh": "<p>3.1 本项目整体按 GNU AGPL-3.0 协议开源分发（部分自有源码保留 AGPL-3.0-or-later 授权）。你可以依照许可证条款复制、修改和再分发本软件，并按要求履行版权声明、许可证保留及提供对应源代码等义务。完整授权说明见项目仓库的 LICENSE 与 NOTICE，以及应用内的“开源代码声明”。</p>\n<p>3.2 第三方组件分别适用各自原有的开源协议与版权声明。文中提及的 Xiaomi、HyperOS、MIUI 等名称与商标均归各自权利人所有，仅用于说明适配范围，不代表任何官方授权、合作或背书。</p>",
          "en": "<p>3.1 This project is distributed as a whole under the GNU AGPL-3.0 license (with original HyperChanger source files retaining AGPL-3.0-or-later grants). You may copy, modify, and redistribute the software in accordance with the license terms, including retaining copyright notices, preserving license texts, and providing corresponding source code. Full license details are available in LICENSE and NOTICE in the repository, as well as the Open-Source Notices page in the app.</p>\n<p>3.2 Third-party components remain subject to their respective licenses and copyright notices. Trademarks such as Xiaomi, HyperOS, and MIUI belong to their respective owners and are referenced solely to describe compatibility, implying no official authorization, partnership, or endorsement.</p>"
        }
      },
      {
        "id": "user-agreement-sec-4",
        "title": {
          "zh": "4. 使用规范与外部资源",
          "en": "4. Conduct and External Resources"
        },
        "html": {
          "zh": "<p>4.1 请合法、合理地使用本软件，勿利用其进行非法获取数据、侵害他人合法权益或破坏系统与网络安全等活动；再分发修改版本时，不得植入恶意代码或冒充官方发布。从外部导入配置预设、音视频素材或资源包时，请注意核实来源安全性。</p>\n<p>4.2 在线歌词、专辑封面、交通素材、快门音效、设备参数预设及其他联网资源均受对应服务方或作者的条款与版权规则约束。请按授权范围使用相关内容，切勿公开分享包含他人隐私或个人敏感信息的配置与日志。</p>",
          "en": "<p>4.1 Use the software lawfully and responsibly. Do not use it to obtain data unlawfully, infringe others&#x27; rights, or compromise system or network security, and do not distribute modified builds containing malicious code or impersonating official releases. When importing presets, media assets, or resource packs, verify that they come from trusted sources.</p>\n<p>4.2 Online lyrics, album artwork, transit assets, shutter sounds, device presets, and other network resources are subject to the terms and copyright rules of their respective providers or authors. Use them as permitted, and never publicly share configurations or logs containing other people&#x27;s privacy or sensitive personal data.</p>"
        }
      },
      {
        "id": "user-agreement-sec-5",
        "title": {
          "zh": "5. 维护与条款更新",
          "en": "5. Maintenance and Updates"
        },
        "html": {
          "zh": "<p>5.1 本项目由作者与社区贡献者利用业余时间维护，按现状免费提供，不承诺永久更新、适配所有机型或提供一对一技术支持。部分功能可能会因系统接口变动、第三方服务调整或合规要求而修改或移除。</p>\n<p>5.2 随着版本迭代，若本协议或《隐私政策》的内容发生重要调整，我们会同步更新正文及修订日期。继续使用新版本前建议留意修订内容；如不认可调整，可停止使用并卸载本软件。</p>",
          "en": "<p>5.1 This project is maintained by the author and community contributors in their spare time and is provided free of charge on an &quot;as-is&quot; basis. Continuous updates, universal device support, and one-on-one technical assistance are not guaranteed. Features may change or be removed due to system API changes, third-party service adjustments, or compliance requirements.</p>\n<p>5.2 If material changes are made to this Agreement or the Privacy Policy in future versions, the text and revision date will be updated accordingly. Please review updates before continuing to use a new version; if you disagree, you may stop using and uninstall the software.</p>"
        }
      },
      {
        "id": "user-agreement-sec-6",
        "title": {
          "zh": "6. 责任范围与联系方式",
          "en": "6. Liability and Contact"
        },
        "html": {
          "zh": "<p>6.1 关于系统稳定性、数据安全、硬件损耗及第三方服务风险，请参阅《免责声明》。本协议与免责声明中的责任限制均在适用法律允许的范围内生效。</p>\n<p>6.2 本协议适用中华人民共和国法律。若个别条款被认定无效，不影响其余条款的效力。如有问题或建议，可通过项目仓库 <a href=\"https://github.com/ColdP/HyperChanger\" target=\"_blank\" rel=\"noopener\">https://github.com/ColdP/HyperChanger</a> 反馈。</p>",
          "en": "<p>6.1 For risks regarding system stability, data safety, hardware wear, and third-party services, please refer to the Disclaimer. Liability limitations in this Agreement and the Disclaimer apply to the extent permitted by applicable law.</p>\n<p>6.2 This Agreement is governed by the laws of the People&#x27;s Republic of China. If any provision is held invalid, the remaining provisions remain in effect. For questions or feedback, please visit the project repository at <a href=\"https://github.com/ColdP/HyperChanger.\" target=\"_blank\" rel=\"noopener\">https://github.com/ColdP/HyperChanger.</a></p>"
        }
      }
    ]
  },
  {
    "id": "privacy-policy",
    "groupId": "legal",
    "icon": "security",
    "title": {
      "zh": "隐私政策",
      "en": "Privacy Policy"
    },
    "description": {
      "zh": "HyperChanger 隐私政策完整正文（同步自应用内置 legal/zh/privacy.txt）。",
      "en": "Full text of the HyperChanger Privacy Policy (synced from in-app legal/en/privacy.txt)."
    },
    "sections": [
      {
        "id": "privacy-policy-overview",
        "title": {
          "zh": "总则与生效日期",
          "en": "Overview & Effective Date"
        },
        "html": {
          "zh": "<p>生效日期：2026年11月1日</p>\n<p>最近修订：2026年11月13日</p>\n<p>本隐私政策用于说明 HyperChanger 在本地存储、功能运行、网络请求及系统权限方面的数据处理方式。HyperChanger 无需注册账号，不内置商业广告或用户行为统计 SDK，也不会建立商业用途的用户画像；当你启用或触发联网功能时，应用会向对应服务方发起必要的网络请求。</p>",
          "en": "<p>Effective date: November 1, 2026</p>\n<p>Last revised: November 13, 2026</p>\n<p>This Privacy Policy explains how HyperChanger handles local storage, runtime data, network requests, and system permissions. HyperChanger requires no account, contains no commercial advertising or behavioral analytics SDKs, and does not build user profiles. When you enable or trigger online features, the app sends necessary network requests to the corresponding service providers.</p>"
        }
      },
      {
        "id": "privacy-policy-sec-1",
        "title": {
          "zh": "1. 本地存储与进程间同步",
          "en": "1. Local Storage and Inter-Process Sync"
        },
        "html": {
          "zh": "<p>1.1 你的界面设置、作用域配置、导入的图片/视频/歌词/音效、预设文件以及运行缓存均保存在设备本地。为使已启用的 Hook 在系统或目标应用内生效，必要配置与素材会通过框架提供的远程偏好（Remote Preferences）或应用内 ContentProvider 等本机进程间机制同步至目标进程。这类同步仅发生在设备本地进程之间，不会上传至云端服务器。</p>\n<p>1.2 当你通过文件、二维码或系统分享导入、导出配置时，由你自行选择保存位置或接收方；本软件不会在后台自动将配置或个人素材备份至云端。你所选用的外部存储或分享渠道受其自身隐私政策约束。</p>",
          "en": "<p>1.1 Your interface settings, scope configurations, imported images/videos/lyrics/sounds, presets, and runtime caches are stored locally on your device. To make active hooks work within the system or target apps, required settings and assets are passed to target processes via local inter-process mechanisms such as framework Remote Preferences or in-app ContentProviders. This synchronization happens strictly between local processes on your device and is never uploaded to cloud servers.</p>\n<p>1.2 When you import or export configurations via files, QR codes, or system sharing, you choose the storage location or recipient yourself. The software does not automatically back up your settings or personal media to the cloud. External storage services or sharing apps you choose are governed by their own privacy policies.</p>"
        }
      },
      {
        "id": "privacy-policy-sec-2",
        "title": {
          "zh": "2. 功能运行时的数据读取",
          "en": "2. Data Accessed During Feature Operation"
        },
        "html": {
          "zh": "<p>2.1 仅在你启用对应功能且目标进程处于作用域内时，模块才会在本机进程内读取通知内容、应用信息、媒体标题、歌手、专辑、时长、封面、播放状态及交通/取餐卡片信息，用于界面展示、匹配与交互。请注意，部分内容可能会在锁屏等可见界面显示，请按需在设置中调整隐私与可见范围。</p>\n<p>2.2 当你授予日历权限并开启锁屏日程显示时，应用会读取必要的日程信息（如事件标题、开始时间和全天状态）供本地展示。读取已安装应用列表仅用于模块内的作用域提示、应用选择与底部导航适配列表。</p>\n<p>2.3 开启传送门增强 OCR 后，待识别图像通过本机接口交由应用内置的本地识别引擎处理，并将结果返回给传送门；识别过程无需上传图像至云端（仅在首次下载 OCR 模型文件时需联网）。目标应用自身的识别流程及后续服务仍适用各自政策。</p>",
          "en": "<p>2.1 Only when corresponding features are enabled and the target process is in scope will the module read notification content, app info, media title, artist, album, duration, artwork, playback state, or transit/pickup card info locally within target processes for display, matching, and interaction. Note that some content may appear on visible surfaces such as the lockscreen; adjust privacy visibility options in settings as needed.</p>\n<p>2.2 When you grant calendar permission and enable lockscreen schedule display, the app reads necessary event details (such as title, start time, and all-day status) for local display. Reading the installed app list is used solely for scope hints, app pickers, and the bottom navigation adaptation list.</p>\n<p>2.3 When Enhanced OCR is enabled, images to be recognized are passed via a local interface to the built-in local recognition engine and results are returned to Portal without uploading images to the cloud (network access is only needed when downloading OCR model files). The target app&#x27;s native recognition flow and subsequent services remain subject to their own policies.</p>"
        }
      },
      {
        "id": "privacy-policy-sec-3",
        "title": {
          "zh": "3. 联网场景：在线音乐与动态内容",
          "en": "3. Network Access: Online Music and Dynamic Content"
        },
        "html": {
          "zh": "<p>3.1 启用在线歌词、曲目信息或封面获取功能后，模块会向你选用的数据源发送必要的匹配参数（如歌曲名、歌手、专辑、时长、歌曲标识或资源链接）。可能访问的服务包括网易云音乐、QQ 音乐、酷狗音乐、酷我音乐、LRCLIB、AMLL/TTML 歌词库、Apple Music / iTunes、MusicBrainz 及其 CDN 或镜像节点，实际请求取决于你开启的功能与来源设置。</p>\n<p>3.2 使用交通卡片素材或可选的云端取餐规则功能时，可能会向 HeyTap / ColorOS 相关资源接口发起请求。交通素材请求路径中可能包含所选城市或地标名称，云端规则请求可能包含 Android API 版本等客户端信息，请结合自身隐私需求决定是否开启。</p>",
          "en": "<p>3.1 When online lyrics, track metadata, or artwork features are enabled, the module sends necessary matching parameters (such as title, artist, album, duration, track ID, or resource URL) to the music sources you choose. These may include NetEase Cloud Music, QQ Music, Kugou, Kuwo, LRCLIB, AMLL/TTML repositories, Apple Music / iTunes, MusicBrainz, and their CDNs or mirrors, depending on your enabled features and source settings.</p>\n<p>3.2 Using transit card assets or optional cloud pickup rules may send requests to HeyTap / ColorOS resource endpoints. Transit asset request paths may include your selected city or landmark name, and cloud rule requests may include client parameters such as the Android API version. Please decide whether to enable these features based on your privacy preferences.</p>"
        }
      },
      {
        "id": "privacy-policy-sec-4",
        "title": {
          "zh": "4. 联网场景：更新、资源与外部链接",
          "en": "4. Network Access: Updates, Resources, and External Links"
        },
        "html": {
          "zh": "<p>4.1 检查更新、下载安装包、加载贡献者列表与头像、获取在线设备参数预设、获取在线快门音效或下载本地 OCR 模型时，应用会访问 GitHub、GitHub Pages、GitHub Raw、Gitee 或资源链接对应的托管服务。</p>\n<p>4.2 应用启动时会自动从 GitHub Pages（失败时尝试 Gitee）刷新公开的 BOSE 调音支持机型列表。该过程仅下载公开的静态列表文件，不会上传你本机的设备代号或硬件标识。</p>\n<p>4.3 点击官网、项目仓库、交流群组或赞助支持等外部链接时，将交由系统浏览器或对应应用打开，后续的网络与数据处理由相应平台负责。如果你主动向仓库提交预设、发起 Issue 或公开分享日志，所提交的内容将对公众可见。</p>",
          "en": "<p>4.1 Checking for updates, downloading packages, loading contributor lists and avatars, browsing online device presets, fetching online shutter sounds, and downloading local OCR models connect to GitHub, GitHub Pages, GitHub Raw, Gitee, or the host serving the resource URL.</p>\n<p>4.2 At app startup, HyperChanger refreshes the public BOSE tuning supported-device list from GitHub Pages (falling back to Gitee on failure). This only downloads a static public list and does not upload your device codename or hardware identifiers.</p>\n<p>4.3 Tapping external links such as the website, repository, community groups, or donation pages opens them in your browser or third-party app, whose network and data handling are governed by that platform. If you choose to submit device presets, open Issues, or share logs publicly, the content you submit will be visible to the public.</p>"
        }
      },
      {
        "id": "privacy-policy-sec-5",
        "title": {
          "zh": "5. 网络连接信息说明",
          "en": "5. Network Connection Information"
        },
        "html": {
          "zh": "<p>5.1 向上述外部服务、托管平台或 CDN 发起请求时，对方服务器按照常规互联网通信方式，可获取请求来源 IP 地址、访问时间、请求路径、查询参数及 User-Agent 等连接信息（部分请求包含模块版本或 Android API 版本）。本软件不会主动在请求中附带 IMEI、Android ID、通讯录或账号密码等无关隐私信息，但第三方服务会依据各自政策保留日志或处理访问记录。</p>",
          "en": "<p>5.1 When sending requests to external services, hosting platforms, or CDNs, the receiving servers can observe standard connection metadata such as your source IP address, access time, request path, query parameters, and User-Agent (some requests include the module version or Android API version). This software does not attach unrelated identifiers such as IMEI, Android ID, contacts, or account passwords, though third-party services may log requests under their own policies.</p>"
        }
      },
      {
        "id": "privacy-policy-sec-6",
        "title": {
          "zh": "6. 权限与 Root 能力说明",
          "en": "6. Permissions and Root Capabilities"
        },
        "html": {
          "zh": "<p>6.1 Root 与框架能力：用于运行环境检测、配置写入与同步、目标进程操作（如重启作用域应用）、诊断日志读取，以及你主动发起的静默更新安装。启用模块即允许相关 Hook 在所选目标进程内执行，请谨慎授予 Root 权限与配置作用域。</p>\n<p>6.2 系统权限用途：文件与媒体选择用于导入或导出图片、视频、歌词及预设；壁纸权限用于光栅动态壁纸等功能；查询所有应用权限用于生成目标应用与适配列表；通知权限用于相关状态提示；日历权限用于锁屏日程展示；安装未知应用权限用于你在应用内触发的更新安装；开机事件用于重启后初始化相关状态。你可以在系统设置中随时管理或撤销这些权限。</p>",
          "en": "<p>6.1 Root and framework capabilities are used for environment checks, writing and syncing settings, managing target processes (such as restarting scoped apps), reading diagnostic logs, and performing user-initiated silent update installations. Enabling the module allows hooks to run inside the scopes you select; manage root access and scopes carefully.</p>\n<p>6.2 System permissions are used as follows: file and media access for importing/exporting images, videos, lyrics, and presets; wallpaper permission for live raster wallpapers and related features; query-all-packages for building target app and navigation adaptation lists; notifications for status alerts; calendar access for lockscreen schedules; install-packages for updates you trigger in-app; and boot-completed events for post-reboot initialization. You can manage or revoke these permissions anytime in system settings.</p>"
        }
      },
      {
        "id": "privacy-policy-sec-7",
        "title": {
          "zh": "7. 日志、数据保留与清理",
          "en": "7. Logs, Retention, and Deletion"
        },
        "html": {
          "zh": "<p>7.1 诊断日志仅在本地生成。导出或分享日志包时，其中可能包含系统环境信息（environment.txt）、通知内容、应用包名或媒体记录；在发送给他人或发布至公开平台前，请务必检查并剔除个人敏感信息。</p>\n<p>7.2 本地设置与导入文件会保留至你主动删除、清除应用数据或卸载本软件为止；缓存数据也可能被系统自动清理。需注意，你主动导出至公共目录的文件、其他目标应用的缓存、框架保存的配置副本以及第三方服务留存的记录不会随卸载自动删除，如需彻底清除请分别处理。</p>",
          "en": "<p>7.1 Diagnostic logs are generated locally only. Exported log archives may contain system environment details (environment.txt), notification content, app package names, or media metadata; always inspect and remove sensitive personal information before sharing logs or posting them publicly.</p>\n<p>7.2 Local settings and imported files remain until you delete them, clear app data, or uninstall the software, while caches may also be cleared by the system. Files you manually exported to public directories, caches inside other target apps, configuration copies kept by the framework, and access records held by third-party servers are not removed automatically upon uninstallation and must be managed separately.</p>"
        }
      },
      {
        "id": "privacy-policy-sec-8",
        "title": {
          "zh": "8. 你的控制权与政策更新",
          "en": "8. Your Controls and Policy Updates"
        },
        "html": {
          "zh": "<p>8.1 你可以随时关闭不需要的功能开关、撤销系统权限、在模块管理器中停用作用域或卸载本软件。如需彻底阻止应用联网，可在系统设置中禁用其网络权限或在离线环境下使用（对应的在线资源与更新功能将同步不可用）。</p>\n<p>8.2 本政策会随功能迭代同步更新，并在页面顶部标注修订日期。如果你对隐私处理有任何疑问，欢迎前往 <a href=\"https://github.com/ColdP/HyperChanger\" target=\"_blank\" rel=\"noopener\">https://github.com/ColdP/HyperChanger</a> 的 Issue 反馈（公开提问前请勿附带敏感个人信息）。</p>",
          "en": "<p>8.1 You can turn off unwanted features, revoke system permissions, disable scopes in your module manager, or uninstall the software at any time. To block all network activity completely, restrict network access in system settings or use the app offline (online resources and update checks will be unavailable).</p>\n<p>8.2 This policy is updated alongside feature changes, with the revision date shown at the top of the page. If you have questions about privacy handling, please open an Issue at <a href=\"https://github.com/ColdP/HyperChanger\" target=\"_blank\" rel=\"noopener\">https://github.com/ColdP/HyperChanger</a> (avoid including sensitive personal data in public posts).</p>"
        }
      }
    ]
  },
  {
    "id": "disclaimer",
    "groupId": "legal",
    "icon": "warning",
    "title": {
      "zh": "免责声明",
      "en": "Disclaimer"
    },
    "description": {
      "zh": "HyperChanger 免责声明完整正文（同步自应用内置 legal/zh/disclaimer.txt）。",
      "en": "Full text of the HyperChanger Disclaimer (synced from in-app legal/en/disclaimer.txt)."
    },
    "sections": [
      {
        "id": "disclaimer-overview",
        "title": {
          "zh": "总则与生效日期",
          "en": "Overview & Effective Date"
        },
        "html": {
          "zh": "<p>生效日期：2026年11月1日</p>\n<p>最近修订：2026年11月13日</p>\n<p>使用 HyperChanger 前，请务必做好重要数据备份，并确认自己掌握在框架中停用模块与恢复设备的方法。Xposed 模块会在运行时直接修改系统或应用行为，即使在适配的 HyperOS 4 设备上，也无法保证所有场景均稳定可用。</p>",
          "en": "<p>Effective date: November 1, 2026</p>\n<p>Last revised: November 13, 2026</p>\n<p>Before using HyperChanger, back up your important data and make sure you know how to disable modules in your framework and recover your device. Xposed modules modify system and app behavior at runtime, and stable operation cannot be guaranteed in all scenarios even on supported HyperOS 4 devices.</p>"
        }
      },
      {
        "id": "disclaimer-sec-1",
        "title": {
          "zh": "1. 独立项目与适配范围",
          "en": "1. Independent Project and Compatibility"
        },
        "html": {
          "zh": "<p>1.1 HyperChanger 是独立的第三方开源项目，与小米公司（Xiaomi）及其关联方无任何官方授权、合作或隶属关系，也不能替代官方系统更新、售后保修或技术支持。</p>\n<p>1.2 本模块主要针对特定版本的 HyperOS 4（Android 17）开发测试。系统补丁、目标应用版本、其他模块冲突以及作用域设置差异，都可能影响实际效果。请勿在非目标系统环境中强行启用。</p>",
          "en": "<p>1.1 HyperChanger is an independent third-party open-source project with no official authorization, partnership, or affiliation with Xiaomi or its affiliates. It does not replace official system updates, warranties, or technical support.</p>\n<p>1.2 This module is primarily developed and tested for specific HyperOS 4 (Android 17) builds. Differences in security patches, target app versions, other modules, or scope configurations may affect behavior. Do not force-enable the module on unsupported systems.</p>"
        }
      },
      {
        "id": "disclaimer-sec-2",
        "title": {
          "zh": "2. 潜在使用风险",
          "en": "2. Potential Risks"
        },
        "html": {
          "zh": "<p>2.1 系统与应用稳定性：启用相关 Hook 后，系统界面（SystemUI）、桌面、系统设置或目标应用可能出现卡顿或闪退，通知、控制中心、锁屏、媒体或导航栏等功能可能异常，严重时可能导致无法进入系统或循环重启。</p>\n<p>2.2 数据与设备恢复：系统故障以及后续的救砖、刷机或格式化操作可能导致个人数据丢失。请务必将重要数据备份至设备以外的可靠位置，维护者无法为你恢复未备份的数据。</p>\n<p>2.3 功耗、发热与屏幕影响：高级模糊、持续动画、常亮显示或高频渲染等效果可能增加设备发热与耗电；长时间在屏幕固定位置显示静态内容也可能提高烧屏风险。实际影响因机型、设置和使用习惯而异。</p>\n<p>2.4 设备安全与官方服务：解锁 Bootloader 和获取 Root 权限可能会影响设备安全性、系统完整性校验、金融支付类应用运行以及官方售后保修政策，具体结果取决于设备厂商、服务方规定及适用法律。</p>",
          "en": "<p>2.1 System and App Stability: Enabling certain hooks may cause System UI, the launcher, Settings, or target apps to lag or crash, or cause notifications, Control Center, the lockscreen, media, or navigation bars to malfunction. In severe cases, the device may fail to boot or enter a bootloop.</p>\n<p>2.2 Data and Device Recovery: System failures and subsequent recovery, flashing, or wiping operations may result in data loss. Always keep backups in a reliable location outside the device; maintainers cannot recover unbacked-up data.</p>\n<p>2.3 Power, Heat, and Display Impact: Advanced blur, continuous animations, always-on displays, and high-frequency rendering may increase heat and battery consumption. Displaying static elements in a fixed area for extended periods may also increase the risk of screen burn-in. Actual impact varies by device, settings, and usage habits.</p>\n<p>2.4 Security and Official Services: Unlocking the bootloader and granting root access may affect device security, system integrity checks, banking or payment apps, and official warranty policies. Specific consequences depend on the device manufacturer, service providers, and applicable laws.</p>"
        }
      },
      {
        "id": "disclaimer-sec-3",
        "title": {
          "zh": "3. 按现状提供与责任边界",
          "en": "3. As-Is Provision and Limitation of Liability"
        },
        "html": {
          "zh": "<p>3.1 本软件及相关文档均按“现状”（AS IS）与“可用状态”（AS AVAILABLE）提供。在法律允许的范围内，作者及贡献者不对软件的无错误运行、持续可用性、特定用途适用性或未来系统版本的兼容性作任何明示或默示担保。</p>\n<p>3.2 在法律允许的范围内，作者及贡献者不对因使用、误用或无法使用本软件而引发的设备损坏、数据丢失、停机或其他直接或间接损失承担赔偿责任。本声明不限制开源许可证或强制性法律赋予你的权利。</p>",
          "en": "<p>3.1 The software and related documentation are provided &quot;AS IS&quot; and &quot;AS AVAILABLE.&quot; To the extent permitted by applicable law, the author and contributors make no express or implied warranties regarding error-free operation, uninterrupted availability, fitness for a particular purpose, or compatibility with future system versions.</p>\n<p>3.2 To the extent permitted by applicable law, the author and contributors are not liable for any device damage, data loss, downtime, or other direct or indirect losses resulting from the use, misuse, or inability to use this software. This Disclaimer does not limit rights granted to you under open-source licenses or mandatory laws.</p>"
        }
      },
      {
        "id": "disclaimer-sec-4",
        "title": {
          "zh": "4. 第三方服务与外部资源",
          "en": "4. Third-Party Services and External Content"
        },
        "html": {
          "zh": "<p>4.1 在线歌词、音乐封面、交通图片、云端规则、快门音效、设备预设及更新信息等均由外部平台或托管仓库提供。开发者无法控制这些服务的可用性、准确性、版权状态或隐私处理规则；外部接口变更、限流或停服可能导致对应功能失效。</p>\n<p>4.2 展示或访问第三方资源不构成开发者对其内容或安全性的保证。请自行核实下载来源与内容授权，并遵守相应平台的使用规则。</p>",
          "en": "<p>4.1 Online lyrics, album artwork, transit images, cloud rules, shutter sounds, device presets, and update metadata are provided by external platforms or hosted repositories. Maintainers have no control over their availability, accuracy, copyright status, or privacy practices; API changes, rate limits, or service shutdowns may render related features unavailable.</p>\n<p>4.2 Displaying or accessing third-party resources does not constitute a warranty or endorsement by the developers. Please verify download sources and content permissions yourself and comply with the rules of the respective platforms.</p>"
        }
      },
      {
        "id": "disclaimer-sec-5",
        "title": {
          "zh": "5. 问题反馈与脱敏提示",
          "en": "5. Issue Reporting and Redaction"
        },
        "html": {
          "zh": "<p>5.1 前往 GitHub 仓库提交问题反馈时，建议提供设备型号、详细系统版本、模块版本、已勾选作用域、复现步骤及导出日志（日志包中的 environment.txt 与诊断记录有助于定位问题）。由于精力有限，项目不承诺固定的修复时限或逐机型适配。</p>\n<p>5.2 日志和截图中可能包含通知文本、应用包名、账号信息、手机号码或位置记录。公开提交或分享给他人前，请务必仔细检查并删除个人敏感信息。</p>",
          "en": "<p>5.1 When reporting an issue on GitHub, please include your device model, exact system version, module version, enabled scopes, reproduction steps, and exported logs (environment.txt and diagnostic logs in the exported ZIP help pinpoint issues). Due to limited resources, fixed repair timelines or per-device adaptations are not promised.</p>\n<p>5.2 Logs and screenshots may contain notification text, app package names, account details, phone numbers, or location records. Always review and redact sensitive personal information before submitting issues publicly or sharing them with others.</p>"
        }
      }
    ]
  }
];
