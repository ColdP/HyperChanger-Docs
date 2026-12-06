import type { IconName } from './icons';

export type Lang = 'zh' | 'en';
export type Theme = 'light' | 'dark';

export interface BilingualText {
  zh: string;
  en: string;
}

export interface DocSection {
  id: string;
  title: BilingualText;
  html: BilingualText;
}

export interface DocPage {
  id: string;
  groupId: string;
  icon: IconName;
  title: BilingualText;
  description: BilingualText;
  sections: DocSection[];
}

export interface SidebarGroup {
  id: string;
  title: BilingualText;
  pageIds: string[];
}

export interface ScopeEntry {
  pkg: string;
  category: 'core' | 'appearance' | 'media' | 'system_app' | 'nav_app' | 'experimental';
  name: BilingualText;
  summary: BilingualText;
}
