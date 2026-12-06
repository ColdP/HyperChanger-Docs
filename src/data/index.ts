import type { DocPage, SidebarGroup } from '../types';
import { GUIDE_DOCS } from './docs-guide';
import { FEATURE_DOCS } from './docs-features';
import { DEV_DOCS } from './docs-dev';
import { LEGAL_DOCS } from './docs-legal';

export { SCOPES } from './scopes';

export const SIDEBAR_GROUPS: SidebarGroup[] = [
  {
    id: 'guide',
    title: { zh: '入门指南', en: 'Getting Started' },
    pageIds: ['quick-start', 'scopes'],
  },
  {
    id: 'features',
    title: { zh: '功能详解（按作用域）', en: 'Features by Scope' },
    pageIds: [
      'features-systemui',
      'features-framework',
      'features-launcher',
      'features-aod',
      'features-wallpaper',
      'features-themes',
      'features-appvault',
      'features-settings',
      'features-updater',
      'features-rearscreen',
      'features-misound',
      'features-camera',
      'features-gallery',
      'features-xiaoai',
      'features-securitycenter',
      'features-dialer',
      'features-portal',
      'features-screenshot',
      'features-screenrecorder',
      'features-smartcard',
      'features-mishare',
      'features-gms',
      'features-joyose',
      'features-experimental',
      'features-navigation',
    ],
  },
  {
    id: 'tutorials',
    title: { zh: '教程与进阶', en: 'Tutorials' },
    pageIds: ['tutorials'],
  },
  {
    id: 'development',
    title: { zh: '构建与贡献', en: 'Build & Contribute' },
    pageIds: ['build', 'contributing'],
  },
  {
    id: 'legal',
    title: { zh: '协议与开源', en: 'Legal & Open Source' },
    pageIds: ['user-agreement', 'privacy-policy', 'disclaimer', 'open-source'],
  },
  {
    id: 'support',
    title: { zh: '帮助与排错', en: 'Support' },
    pageIds: ['faq'],
  },
];

export const DOC_PAGES: DocPage[] = [...GUIDE_DOCS, ...FEATURE_DOCS, ...DEV_DOCS, ...LEGAL_DOCS];

const PAGE_MAP = new Map<string, DocPage>(DOC_PAGES.map((p) => [p.id, p]));

export const ORDERED_DOC_IDS: string[] = SIDEBAR_GROUPS.flatMap((g) => g.pageIds);

export function getDocPage(id: string): DocPage | undefined {
  return PAGE_MAP.get(id);
}

export const UI_TEXT = {
  brand: 'HyperChanger Project',
  nav: {
    guide: { zh: '指南', en: 'Guide' },
    features: { zh: '功能', en: 'Features' },
    tutorials: { zh: '教程', en: 'Tutorials' },
    build: { zh: '构建与贡献', en: 'Build' },
    legal: { zh: '协议与开源', en: 'Legal' },
    faq: { zh: '常见问题', en: 'FAQ' },
  },
  search: {
    trigger: { zh: '搜索文档或作用域…', en: 'Search docs or scopes...' },
    placeholder: {
      zh: '输入关键词、功能名或包名（如 com.miui.home）',
      en: 'Type a keyword, feature, or package ID (e.g. com.miui.home)',
    },
    empty: { zh: '未找到匹配的文档或作用域', en: 'No matching documentation or scopes found' },
    hintNav: { zh: '↑↓ 切换 · Enter 打开 · Esc 关闭', en: '↑↓ Navigate · Enter Open · Esc Close' },
    scopeTag: { zh: '作用域', en: 'Scope' },
  },
  home: {
    subtitle: {
      zh: '面向小米 HyperOS 4（Android 17）的现代 Xposed 模块技术文档。涵盖 58 个作用域功能详解、安装教程、源码构建、协议与排错指南。',
      en: 'Technical documentation for HyperChanger, the modern Xposed module for Xiaomi HyperOS 4 (Android 17). Covers all 58 scopes, tutorials, builds, licensing, and troubleshooting.',
    },
    primaryCta: { zh: '快速开始', en: 'Get Started' },
    secondaryCta: { zh: '查看 Releases', en: 'View Releases' },
    showcaseTitle: { zh: '按作用域快速直达', en: 'Jump Straight by Scope' },
    showcaseDesc: {
      zh: '点击任意柔光玻璃面板体验触控光感扩散，并直接进入对应作用域的技术文档。',
      en: 'Tap any Soft Light Glass tile to experience radial touch light diffusion and open its scope guide.',
    },
  },
  toc: {
    title: { zh: '本页目录', en: 'On this page' },
  },
  pager: {
    prev: { zh: '上一页', en: 'Previous' },
    next: { zh: '下一页', en: 'Next' },
  },
  copy: {
    idle: { zh: '复制', en: 'Copy' },
    done: { zh: '已复制', en: 'Copied' },
  },
  scopeFilter: {
    all: { zh: '全部 (58)', en: 'All (58)' },
    core: { zh: '核心系统', en: 'Core' },
    appearance: { zh: '外观与壁纸', en: 'Appearance' },
    system_app: { zh: '系统应用', en: 'System Apps' },
    media: { zh: '相机与输入', en: 'Media & IME' },
    nav_app: { zh: '底部导航 (22)', en: 'Bottom Nav (22)' },
    experimental: { zh: '实验性', en: 'Experimental' },
    placeholder: { zh: '按名称或包名筛选作用域…', en: 'Filter scopes by name or package ID...' },
    colName: { zh: '作用域名称', en: 'Scope Name' },
    colPkg: { zh: '包名 / 标识', en: 'Package ID' },
    colDesc: { zh: '主要覆盖功能', en: 'Key Capabilities' },
  },
  footer: {
    license: {
      zh: '基于 GNU AGPL-3.0 开源分发 · 文档同步自 HyperChanger v1.2.3',
      en: 'Licensed under GNU AGPL-3.0 · Synced with HyperChanger v1.2.3',
    },
  },
} as const;
