export type Language = 'EN' | 'CN';

export interface LocalizedString {
  EN: string;
  CN: string;
}

export interface NewsItem {
  id: string;
  title: LocalizedString;
  summary: LocalizedString;
  date: LocalizedString;
  category: LocalizedString;
  priority: 'TOP' | 'HOT' | 'RISING' | 'NEW';
  priorityLabel: LocalizedString;
  source: LocalizedString;
  detail?: {
    fullSummary: LocalizedString;
    findings: { title: LocalizedString; desc: LocalizedString }[];
    severity: number; // 0-100
    action: LocalizedString;
  };
}

export type Platform = 'Twitter' | 'Xiaohongshu' | 'Weibo' | 'Reddit' | 'TikTok' | 'Douyin';

export interface Source {
  id: string;
  name: string;
  handle: string;
  platform: Platform;
  avatarColor: string;
}

export interface User {
  id: string;
  username: string;
  email: string;
}

export type ViewState = 'AUTH' | 'HOME' | 'DETAIL' | 'SOURCES' | 'SETTINGS';
