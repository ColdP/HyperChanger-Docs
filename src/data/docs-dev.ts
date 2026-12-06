import type { DocPage } from '../types';

export const DEV_DOCS: DocPage[] = [
  {
    id: 'build',
    groupId: 'development',
    icon: 'update',
    title: { zh: '从源码构建', en: 'Build from Source' },
    description: {
      zh: '完整的本地编译、NDK r30 路径映射、Release 签名配置与目录结构说明。',
      en: 'Complete local build prerequisites, NDK r30 path setup, release signing, and repository structure.',
    },
    sections: [
      {
        id: 'build-env',
        title: { zh: '环境要求与工具链', en: 'Prerequisites & Toolchain' },
        html: {
          zh: `
            <div class="table-wrap">
              <table class="doc-table">
                <thead>
                  <tr><th>组件</th><th>推荐版本（与 CI 一致）</th></tr>
                </thead>
                <tbody>
                  <tr><td>JDK</td><td>JDK 21（Temurin）</td></tr>
                  <tr><td>Android SDK</td><td><code>compileSdk 37</code> / <code>targetSdk 37</code> / <code>minSdk 35</code></td></tr>
                  <tr><td>Android NDK</td><td>NDK r30（<code>30.0.16248370</code>），仅构建 <code>arm64-v8a</code></td></tr>
                  <tr><td>CMake</td><td><code>3.22.1</code></td></tr>
                  <tr><td>Gradle / AGP</td><td>Gradle Wrapper <code>9.6.1</code> / Android Gradle Plugin <code>9.2.1</code></td></tr>
                </tbody>
              </table>
            </div>
            <div class="callout">
              <div class="callout-title">固定 NDK 路径说明</div>
              <p><code>app/build.gradle.kts</code> 将 NDK 路径固定指向仓库内的 <code>.build-tmp/android-ndk-r30</code>。在运行 Gradle 之前，请先将 NDK r30 放置在该目录，或创建指向已安装 NDK 的符号链接 / 目录联接。</p>
            </div>
          `,
          en: `
            <div class="table-wrap">
              <table class="doc-table">
                <thead>
                  <tr><th>Tool</th><th>Version (matching GitHub Actions CI)</th></tr>
                </thead>
                <tbody>
                  <tr><td>JDK</td><td>JDK 21 (Temurin)</td></tr>
                  <tr><td>Android SDK</td><td><code>compileSdk 37</code> / <code>targetSdk 37</code> / <code>minSdk 35</code></td></tr>
                  <tr><td>Android NDK</td><td>NDK r30 (<code>30.0.16248370</code>), targeting <code>arm64-v8a</code> only</td></tr>
                  <tr><td>CMake</td><td><code>3.22.1</code></td></tr>
                  <tr><td>Gradle / AGP</td><td>Gradle Wrapper <code>9.6.1</code> / Android Gradle Plugin <code>9.2.1</code></td></tr>
                </tbody>
              </table>
            </div>
            <div class="callout">
              <div class="callout-title">Fixed NDK Path</div>
              <p><code>app/build.gradle.kts</code> pins <code>ndkPath</code> to <code>.build-tmp/android-ndk-r30</code> inside the repository. Place NDK r30 there or link it to your installed NDK before running Gradle.</p>
            </div>
          `,
        },
      },
      {
        id: 'build-commands',
        title: { zh: '构建命令（Linux / macOS / Windows）', en: 'Build Commands' },
        html: {
          zh: `
            <h3>Linux / macOS</h3>
            <div class="code-block">
              <div class="code-block-header"><span>bash</span><button class="copy-btn" data-copy-target>复制</button></div>
              <pre><code>git clone https://github.com/ColdP/HyperChanger.git
cd HyperChanger

# 链接已安装的 NDK r30
mkdir -p .build-tmp
ln -s "$ANDROID_HOME/ndk/30.0.16248370" .build-tmp/android-ndk-r30

chmod +x gradlew
./gradlew :app:assembleDebug</code></pre>
            </div>
            <h3>Windows PowerShell</h3>
            <div class="code-block">
              <div class="code-block-header"><span>powershell</span><button class="copy-btn" data-copy-target>复制</button></div>
              <pre><code>git clone https://github.com/ColdP/HyperChanger.git
cd HyperChanger

# 创建指向本地 NDK r30 的目录联接
New-Item -ItemType Directory -Force .build-tmp | Out-Null
New-Item -ItemType Junction -Path ".build-tmp\\android-ndk-r30" -Target "$env:ANDROID_HOME\\ndk\\30.0.16248370"

.\\gradlew.bat :app:assembleDebug</code></pre>
            </div>
            <p>Debug APK 默认输出至 <code>app/build/outputs/apk/debug/app-debug.apk</code>。注意：构建成功仅验证编译与打包，系统 Hook、GPU 材质与目标应用交互仍需在真实设备及对应版本上验证。</p>
          `,
          en: `
            <h3>Linux / macOS</h3>
            <div class="code-block">
              <div class="code-block-header"><span>bash</span><button class="copy-btn" data-copy-target>Copy</button></div>
              <pre><code>git clone https://github.com/ColdP/HyperChanger.git
cd HyperChanger

# Symlink installed NDK r30
mkdir -p .build-tmp
ln -s "$ANDROID_HOME/ndk/30.0.16248370" .build-tmp/android-ndk-r30

chmod +x gradlew
./gradlew :app:assembleDebug</code></pre>
            </div>
            <h3>Windows PowerShell</h3>
            <div class="code-block">
              <div class="code-block-header"><span>powershell</span><button class="copy-btn" data-copy-target>Copy</button></div>
              <pre><code>git clone https://github.com/ColdP/HyperChanger.git
cd HyperChanger

# Create a directory junction to local NDK r30
New-Item -ItemType Directory -Force .build-tmp | Out-Null
New-Item -ItemType Junction -Path ".build-tmp\\android-ndk-r30" -Target "$env:ANDROID_HOME\\ndk\\30.0.16248370"

.\\gradlew.bat :app:assembleDebug</code></pre>
            </div>
            <p>Debug APKs are output to <code>app/build/outputs/apk/debug/app-debug.apk</code>. A clean build verifies compilation and packaging only; runtime hooks and GPU materials still require on-device testing.</p>
          `,
        },
      },
      {
        id: 'release-signing',
        title: { zh: 'Release 签名与目录结构', en: 'Release Signing & Repository Layout' },
        html: {
          zh: `
            <p>Release 签名通过 Gradle 属性 <code>releaseStoreFile</code>、<code>releaseStorePassword</code>、<code>releaseKeyAlias</code>、<code>releaseKeyPassword</code> 传入（切勿将密钥或密码提交至仓库）。签名构建输出至 <code>app/build/outputs/apk/release/</code>，发布命名规范为 <code>HyperChanger-v&lt;VersionName&gt;.apk</code>（空格替换为连字符，如 <code>HyperChanger-v1.2.3.apk</code>）。</p>
            <div class="code-block">
              <div class="code-block-header"><span>Project Structure</span><button class="copy-btn" data-copy-target>复制</button></div>
              <pre><code>HyperChanger/
├── app/
│   ├── src/main/java/       Kotlin / Java 模块、Hook 与 Compose 界面源码
│   ├── src/main/assets/     语言包、应用导航资源、法律文档与第三方许可声明
│   ├── src/main/cpp/        ARM64 原生补丁源码（Dock、文件夹等）
│   ├── src/main/jniLibs/    预编译 ARM64 libhyperpatch.so
│   ├── src/main/res/        Android 资源与图标
│   └── src/main/resources/  libxposed 入口、module.prop 与 scope.list
├── languages/example.json   自定义语言包模板
├── .github/workflows/       CI Debug 与签名 Release 工作流
├── CONTRIBUTING.md / CONTRIBUTING_zh.md
├── NOTICE
└── LICENSE                  GNU AGPL-3.0 许可证全文</code></pre>
            </div>
          `,
          en: `
            <p>Configure release signing via Gradle properties <code>releaseStoreFile</code>, <code>releaseStorePassword</code>, <code>releaseKeyAlias</code>, and <code>releaseKeyPassword</code> (always store keystores outside the repo). Signed APKs are written to <code>app/build/outputs/apk/release/</code> and named <code>HyperChanger-v&lt;VersionName&gt;.apk</code>.</p>
            <div class="code-block">
              <div class="code-block-header"><span>Project Structure</span><button class="copy-btn" data-copy-target>Copy</button></div>
              <pre><code>HyperChanger/
├── app/
│   ├── src/main/java/       Kotlin / Java hooks, module logic & Compose UI
│   ├── src/main/assets/     Language packs, nav assets, legal docs & notices
│   ├── src/main/cpp/        ARM64 native patch sources (Dock, folders, etc.)
│   ├── src/main/jniLibs/    Prebuilt ARM64 libhyperpatch.so
│   ├── src/main/res/        Android resources & drawables
│   └── src/main/resources/  libxposed entries, module.prop & scope.list
├── languages/example.json   Language-pack template
├── .github/workflows/       CI debug & signed release workflows
├── CONTRIBUTING.md / CONTRIBUTING_zh.md
├── NOTICE
└── LICENSE                  GNU AGPL-3.0 license text</code></pre>
            </div>
          `,
        },
      },
    ],
  },
  {
    id: 'contributing',
    groupId: 'development',
    icon: 'link',
    title: { zh: '贡献指南', en: 'Contributing Guide' },
    description: {
      zh: '参与 HyperChanger 开发与问题反馈的分支规范、代码风格、PR 要求与行为准则。',
      en: 'Branching workflow, Kotlin style, commit conventions, PR checklist, and issue reporting guidelines.',
    },
    sections: [
      {
        id: 'contrib-workflow',
        title: { zh: '提交代码流程', en: 'Contribution Workflow' },
        html: {
          zh: `
            <p>欢迎提交 Issue 与 Pull Request 改进 HyperChanger。在动手实现较大的行为变更、新增 Hook 目标或 API 调整之前，请先发起 Issue 与维护者讨论方案。</p>
            <ol>
              <li>在 GitHub 上 Fork <code>ColdP/HyperChanger</code> 并克隆到本地。</li>
              <li>为单个独立改动创建特性分支：<code>git checkout -b feat/your-feature-name</code>。</li>
              <li>遵循项目已有的 Kotlin 官方代码风格与 Java 风格，并保持对 <code>minSdk 35</code> 的兼容。</li>
              <li>使用简洁的英文 Conventional Commits 提交信息，例如：
                <ul>
                  <li><code>feat: add lock screen shortcut option</code></li>
                  <li><code>fix: avoid System UI restart loop</code></li>
                  <li><code>docs: clarify LSPosed setup</code></li>
                </ul>
              </li>
              <li>在所有相关作用域上完成构建与真机验证后，向主仓库 <code>main</code> 分支发起 Pull Request。</li>
            </ol>
          `,
          en: `
            <p>Issues and pull requests are welcome. Please open an issue before implementing large behavioral changes, new hook targets, or API updates so the approach can be aligned first.</p>
            <ol>
              <li>Fork <code>ColdP/HyperChanger</code> on GitHub and clone locally.</li>
              <li>Create a focused branch: <code>git checkout -b feat/your-feature-name</code>.</li>
              <li>Follow the official Kotlin code style and keep compatibility with <code>minSdk 35</code> unless explicitly updated.</li>
              <li>Use concise English commit messages:
                <ul>
                  <li><code>feat: add lock screen shortcut option</code></li>
                  <li><code>fix: avoid System UI restart loop</code></li>
                  <li><code>docs: clarify LSPosed setup</code></li>
                </ul>
              </li>
              <li>Build and verify across all affected scopes, then open a PR against <code>main</code>.</li>
            </ol>
          `,
        },
      },
      {
        id: 'pr-checklist',
        title: { zh: 'PR 检查清单与行为准则', en: 'PR Checklist & Code of Conduct' },
        html: {
          zh: `
            <ul>
              <li><strong>禁止提交无关产物</strong>：不要在 PR 中包含编译生成的 APK、签名密钥、构建目录、设备日志或个人配置文件。</li>
              <li><strong>说明清晰完整</strong>：PR 描述中写明改动内容、测试方式与兼容性影响；UI 改动请附截图，Hook 修复请附脱敏后的 Logcat 输出。</li>
              <li><strong>许可协议说明</strong>：提交至本仓库的贡献遵循仓库 <code>LICENSE</code> 与 <code>NOTICE</code> 中的开源授权条款。</li>
              <li><strong>行为准则</strong>：请保持尊重、建设性且聚焦技术本身。</li>
            </ul>
          `,
          en: `
            <ul>
              <li><strong>No generated artifacts</strong>: Never commit APKs, keystores, build outputs, device logs, or personal configs.</li>
              <li><strong>Clear PR notes</strong>: Describe what changed, how it was tested, and compatibility impacts. Attach screenshots for UI updates and redacted Logcat for hook fixes.</li>
              <li><strong>Licensing</strong>: Contributions are licensed under the repository <code>LICENSE</code> and <code>NOTICE</code> terms.</li>
              <li><strong>Code of Conduct</strong>: Keep all discussions respectful, constructive, and focused on the project.</li>
            </ul>
          `,
        },
      },
    ],
  },
  {
    id: 'legal',
    groupId: 'legal',
    icon: 'security',
    title: { zh: '用户协议、隐私政策与免责声明', en: 'User Agreement, Privacy & Disclaimer' },
    description: {
      zh: '同步自 HyperChanger 应用内置法律文档（生效日期：2026 年 11 月 1 日；最近修订：2026 年 11 月 13 日）。',
      en: 'Synced with HyperChanger in-app legal documents (Effective: November 1, 2026; Last revised: November 13, 2026).',
    },
    sections: [
      {
        id: 'user-agreement',
        title: { zh: '用户协议', en: 'User Agreement' },
        html: {
          zh: `
            <p><strong>生效日期</strong>：2026年11月1日 · <strong>最近修订</strong>：2026年11月13日</p>
            <ul>
              <li><strong>确认与使用</strong>：在首次引导页勾选同意并输入验证码即表示你已阅读并理解《用户协议》《免责声明》与《隐私政策》。仅安装应用不会自动启用全部功能，需由框架状态、勾选作用域与功能开关共同决定。</li>
              <li><strong>运行环境与安全</strong>：主要面向特定 HyperOS 4（Android 17）构建适配，不支持 MIUI、HyperOS 1–3、其他品牌系统、AOSP 及未验证第三方 ROM。需具备 Root 与兼容 Xposed 框架，并熟悉备份与救砖操作。</li>
              <li><strong>开源与商标</strong>：项目整体按 GNU AGPL-3.0 开源分发（自有原创源码保留 AGPL-3.0-or-later）。Xiaomi、HyperOS、MIUI 等商标归各自权利人所有，与本项目无官方隶属或授权关系。</li>
              <li><strong>使用规范与维护</strong>：禁止用于非法用途或植入恶意代码冒充官方发布；项目由社区业余时间按现状免费维护，不承诺永久更新或一对一支持。适用中华人民共和国法律。</li>
            </ul>
          `,
          en: `
            <p><strong>Effective date</strong>: November 1, 2026 · <strong>Last revised</strong>: November 13, 2026</p>
            <ul>
              <li><strong>Acceptance & usage</strong>: Checking agreement and entering the verification code during onboarding confirms acceptance of the User Agreement, Disclaimer, and Privacy Policy. Installing the app does not enable hooks automatically; behavior depends on framework status, selected scopes, and toggles.</li>
              <li><strong>Environment & safety</strong>: Primarily built for specific HyperOS 4 (Android 17) builds. MIUI, HyperOS 1–3, other OEM ROMs, and AOSP are unsupported. Root access and recovery familiarity are required.</li>
              <li><strong>License & trademarks</strong>: Distributed as a whole under GNU AGPL-3.0 (original files retain AGPL-3.0-or-later). Xiaomi, HyperOS, and MIUI trademarks belong to their respective owners with no official endorsement.</li>
              <li><strong>Conduct & maintenance</strong>: Use lawfully and never redistribute malicious or impersonated builds. Maintained free of charge on an "as-is" basis; governed by the laws of the People's Republic of China.</li>
            </ul>
          `,
        },
      },
      {
        id: 'privacy-policy',
        title: { zh: '隐私政策', en: 'Privacy Policy' },
        html: {
          zh: `
            <p>HyperChanger <strong>无需注册账号，不内置商业广告或用户行为统计 SDK</strong>，也不会建立商业用户画像。</p>
            <ul>
              <li><strong>本地存储与进程间同步</strong>：界面设置、导入素材、预设与缓存全部保存在设备本地，仅通过框架 Remote Preferences 或本机 ContentProvider 同步至目标进程，不自动上传云端。</li>
              <li><strong>运行时读取</strong>：仅在开启对应功能且勾选作用域时，在本地读取通知内容、媒体信息、日历日程（需授权）或已安装应用列表。传送门增强 OCR 完全在本地引擎运行，不上传图像。</li>
              <li><strong>联网场景说明</strong>：仅在你主动开启在线歌词/封面（网易云、QQ 音乐、酷狗、酷我、LRCLIB、AMLL/TTML、Apple Music / iTunes、MusicBrainz）、交通素材/云端取餐规则（HeyTap / ColorOS）、检查更新、在线设备预设/快门声、OCR 模型下载，或启动时拉取公开静态 BOSE 机型列表（GitHub Pages / Gitee，不上传本机代号）时产生网络请求。</li>
              <li><strong>权限与控制权</strong>：可随时在系统设置中撤销文件、日历、通知、安装未知应用或网络权限，或在框架中停用作用域与卸载应用。</li>
            </ul>
          `,
          en: `
            <p>HyperChanger <strong>requires no account and contains zero commercial advertising or behavioral analytics SDKs</strong>.</p>
            <ul>
              <li><strong>Local storage & IPC</strong>: All settings, imported assets, presets, and caches stay on your device and sync strictly locally via Remote Preferences or in-app ContentProviders.</li>
              <li><strong>Runtime access</strong>: Notification content, media metadata, calendar events (when granted), and installed package lists are read locally only when corresponding features and scopes are active. Portal OCR processes images strictly on-device.</li>
              <li><strong>Network scenarios</strong>: Network requests occur only for features you enable or trigger: online lyrics/artwork sources, optional transit/pickup assets, update checks, online presets/shutter sounds, OCR model downloads, and fetching the public static BOSE device list at startup (without uploading your device ID).</li>
              <li><strong>User control</strong>: You can revoke any system permission, restrict network access, disable scopes, or uninstall the app at any time.</li>
            </ul>
          `,
        },
      },
      {
        id: 'disclaimer',
        title: { zh: '免责声明', en: 'Disclaimer' },
        html: {
          zh: `
            <ul>
              <li><strong>独立第三方项目</strong>：与小米公司及其关联方无任何官方授权、合作或隶属关系。</li>
              <li><strong>系统与数据风险</strong>：运行时 Hook 可能导致 SystemUI、桌面或应用卡顿闪退，极端情况下可能无法开机或循环重启；救砖与刷机可能导致数据丢失，请务必提前异地备份。</li>
              <li><strong>功耗与硬件影响</strong>：高级模糊、持续动画、常亮显示与高频渲染可能增加设备发热、耗电及固定区域烧屏风险；解锁 Bootloader 与 Root 可能影响系统完整性校验、金融应用及官方保修。</li>
              <li><strong>按现状提供</strong>：本软件与文档均按“现状（AS IS）”提供，在适用法律允许的范围内不对直接或间接损失承担赔偿责任。</li>
            </ul>
          `,
          en: `
            <ul>
              <li><strong>Independent project</strong>: No official affiliation, partnership, or authorization from Xiaomi.</li>
              <li><strong>Stability & data risks</strong>: Runtime hooks can cause UI lag, crashes, or bootloops; recovery or flashing can wipe data. Always keep off-device backups.</li>
              <li><strong>Power, heat & security</strong>: Advanced blur, animations, and always-on rendering may increase battery drain, heat, and burn-in risk; unlocking bootloaders and rooting can impact integrity checks, banking apps, and warranties.</li>
              <li><strong>As-is provision</strong>: Provided "AS IS" and "AS AVAILABLE" without warranties to the fullest extent permitted by applicable law.</li>
            </ul>
          `,
        },
      },
    ],
  },
  {
    id: 'open-source',
    groupId: 'legal',
    icon: 'document',
    title: { zh: '开源许可与第三方致谢', en: 'Open Source License & Credits' },
    description: {
      zh: 'GNU AGPL-3.0 组合分发条款、历史授权边界与所有上游开源项目及依赖致谢。',
      en: 'GNU AGPL-3.0 combined distribution terms, historical license boundaries, and third-party open-source credits.',
    },
    sections: [
      {
        id: 'agpl-license',
        title: { zh: 'GNU AGPL-3.0 组合分发说明', en: 'GNU AGPL-3.0 Combined Distribution' },
        html: {
          zh: `
            <p>HyperChanger（Copyright 2026 btm_m）整体组合分发采用 <strong>GNU Affero General Public License v3.0（AGPL-3.0）</strong>：</p>
            <ul>
              <li><strong>原创源码</strong>：HyperChanger 自有原创文件保留 <code>AGPL-3.0-or-later</code> 授权。</li>
              <li><strong>组合分发原因</strong>：由于导入的新版 HyperMusicCover（2026-10-30 源码快照）仅允许 <code>AGPL-3.0-only</code>，因此整体组合分发统一遵循第 3 版条款。</li>
              <li><strong>历史版本</strong>：项目早期曾以 MIT / Apache-2.0 分发，对应历史版本继续保留其原许可证授予的权利。</li>
              <li><strong>对应源代码义务</strong>：再分发修改版本时，必须完整提供包括 HyperChanger 源码、导入运行时及所有修改在内的对应源代码，仅指向单一上游仓库 URL 不满足合规要求。完整条款见仓库 <code>LICENSE</code> 与 <code>NOTICE</code>。</li>
            </ul>
          `,
          en: `
            <p>HyperChanger (Copyright 2026 btm_m) is distributed as a combined work under the <strong>GNU Affero General Public License, version 3 (AGPL-3.0)</strong>:</p>
            <ul>
              <li><strong>Original source</strong>: Original HyperChanger files retain their <code>AGPL-3.0-or-later</code> grant.</li>
              <li><strong>Combined version</strong>: Because the imported HyperMusicCover 2026-10-30 snapshot is <code>AGPL-3.0-only</code>, the combined distribution uses AGPL version 3.</li>
              <li><strong>Historical releases</strong>: Earlier MIT and Apache-2.0 releases retain the rights granted under their original licenses.</li>
              <li><strong>Corresponding source</strong>: Redistributors of modified builds must provide complete corresponding source including HyperChanger, imported runtimes, and all modifications. See <code>LICENSE</code> and <code>NOTICE</code> for full details.</li>
            </ul>
          `,
        },
      },
      {
        id: 'third-party-credits',
        title: { zh: '第三方开源组件与上游致谢', en: 'Third-Party Components & Acknowledgments' },
        html: {
          zh: `
            <div class="table-wrap">
              <table class="doc-table">
                <thead>
                  <tr><th>项目 / 组件</th><th>许可证</th><th>在 HyperChanger 中的用途</th></tr>
                </thead>
                <tbody>
                  <tr><td><a href="https://github.com/compose-miuix-ui/miuix" target="_blank" rel="noopener">MIUIX 0.9.5-rc03</a></td><td>Apache-2.0</td><td>模块设置界面、偏好组件、可变符号图标、模糊与 HyperOS Glass 材质核心</td></tr>
                  <tr><td>COUI (<code>0.0.1-alpha8</code>)</td><td>开源组件</td><td>配套应用 ColorOS 界面风格支持</td></tr>
                  <tr><td><a href="https://github.com/zyl6932/HyperMusicCover" target="_blank" rel="noopener">HyperMusicCover</a></td><td>AGPL-3.0-only / Apache-2.0 / GPL-3.0</td><td>音乐锁屏、黑胶封面、歌词与锁屏胶囊（2026-10-30 快照深度适配）</td></tr>
                  <tr><td><a href="https://github.com/1812z/HyperIsland" target="_blank" rel="noopener">HyperIsland 3.1.8</a></td><td>MIT</td><td>收起态超级岛平滑轮廓、大小岛间距与人脸解锁岛</td></tr>
                  <tr><td><a href="https://github.com/ReChronoRain/HyperCeiler" target="_blank" rel="noopener">HyperCeiler</a></td><td>AGPL-3.0-or-later / MIT</td><td>省电与电池详情扩展、视频工具箱温控限制移除参考适配</td></tr>
                  <tr><td><a href="https://github.com/Solomonstery/HyperBackground" target="_blank" rel="noopener">HyperBackground 1.4.5-beta2</a></td><td>MIT</td><td>系统设置标题栏渐变背景模糊</td></tr>
                  <tr><td>HyperModifier</td><td>GPL-3.0</td><td>小部件白名单、堆叠与玻璃背景兼容性实现</td></tr>
                  <tr><td><a href="https://github.com/adaptech-cz/Tesseract4Android" target="_blank" rel="noopener">Tesseract4Android 4.9.0</a></td><td>Apache-2.0 / BSD</td><td>传送门本地中日英 OCR 引擎（含 Tesseract 5.5.1 与 Leptonica 1.85.0）</td></tr>
                  <tr><td>AndroidLiquidGlass / Backdrop &amp; Shapes</td><td>Apache-2.0</td><td>液态玻璃与连续圆角图形渲染基础</td></tr>
                  <tr><td>DexKit 2.2.0 / libxposed 102 / HiddenApiBypass</td><td>LGPL / Apache-2.0</td><td>现代 Xposed API 102 服务连接、运行时字节码定位与隐藏 API 兼容</td></tr>
                </tbody>
              </table>
            </div>
          `,
          en: `
            <div class="table-wrap">
              <table class="doc-table">
                <thead>
                  <tr><th>Project / Component</th><th>License</th><th>Role in HyperChanger</th></tr>
                </thead>
                <tbody>
                  <tr><td><a href="https://github.com/compose-miuix-ui/miuix" target="_blank" rel="noopener">MIUIX 0.9.5-rc03</a></td><td>Apache-2.0</td><td>Companion app UI, preferences, variable symbol icons, blur, and HyperOS Glass</td></tr>
                  <tr><td>COUI (<code>0.0.1-alpha8</code>)</td><td>Open Source</td><td>ColorOS interface style support inside the companion app</td></tr>
                  <tr><td><a href="https://github.com/zyl6932/HyperMusicCover" target="_blank" rel="noopener">HyperMusicCover</a></td><td>AGPL-3.0-only / Apache-2.0 / GPL-3.0</td><td>Music lock screen, vinyl artwork, lyrics, and lockscreen capsules</td></tr>
                  <tr><td><a href="https://github.com/1812z/HyperIsland" target="_blank" rel="noopener">HyperIsland 3.1.8</a></td><td>MIT</td><td>Collapsed island contour smoothing, spacing, and face-unlock island</td></tr>
                  <tr><td><a href="https://github.com/ReChronoRain/HyperCeiler" target="_blank" rel="noopener">HyperCeiler</a></td><td>AGPL-3.0-or-later / MIT</td><td>Battery stats/health extensions and video toolbox thermal limit removal</td></tr>
                  <tr><td><a href="https://github.com/Solomonstery/HyperBackground" target="_blank" rel="noopener">HyperBackground 1.4.5-beta2</a></td><td>MIT</td><td>Settings title-bar gradient backdrop blur</td></tr>
                  <tr><td>HyperModifier</td><td>GPL-3.0</td><td>Widget whitelist, stacking, and glass background compatibility</td></tr>
                  <tr><td><a href="https://github.com/adaptech-cz/Tesseract4Android" target="_blank" rel="noopener">Tesseract4Android 4.9.0</a></td><td>Apache-2.0 / BSD</td><td>Local CJK/EN OCR runtime for Portal (Tesseract 5.5.1 + Leptonica 1.85.0)</td></tr>
                  <tr><td>AndroidLiquidGlass / Backdrop &amp; Shapes</td><td>Apache-2.0</td><td>Liquid glass and continuous squircle rendering primitives</td></tr>
                  <tr><td>DexKit 2.2.0 / libxposed 102 / HiddenApiBypass</td><td>LGPL / Apache-2.0</td><td>Modern libxposed API 102 integration, DEX lookup, and hidden API access</td></tr>
                </tbody>
              </table>
            </div>
          `,
        },
      },
    ],
  },
];
