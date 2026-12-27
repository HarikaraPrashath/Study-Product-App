export type ThemeName = 'light' | 'dark';

export const THEME_STORAGE_KEY = '@auroze/theme';

export type AurozeThemeColors = {
  scene: string;
  card: string;
  border: string;
  ink: string;
  muted: string;
  primary: string;
  primaryDark: string;
  mint: string;
  mintDark: string;
  iconPrimary: string;
  iconSecondary: string;
  iconInk: string;
  statusBarStyle: 'light' | 'dark' | 'auto';
  tabBar: string;
  tabBorder: string;
  tabActive: string;
  tabInactive: string;
};

export const AurozeThemes: Record<ThemeName, AurozeThemeColors> = {
  light: {
    scene: '#F5F7FA',
    card: '#FFFFFF',
    border: '#E5E7EB',
    ink: '#1A2332',
    muted: '#6B7280',
    primary: '#1B4D3E',
    primaryDark: '#1B4D3E',
    mint: '#E8F5EF',
    mintDark: '#D4EDE3',
    iconPrimary: '#1B4D3E',
    iconSecondary: '#1E3A5F',
    iconInk: '#1A2332',
    statusBarStyle: 'dark',
    tabBar: '#FFFFFF',
    tabBorder: '#E5E7EB',
    tabActive: '#1B4D3E',
    tabInactive: '#6B7280',
  },
  dark: {
    scene: '#000000',
    card: '#161616',
    border: '#262626',
    ink: '#F9FAFB',
    muted: '#9CA3AF',
    primary: '#2D9B7A',
    primaryDark: '#1B4D3E',
    mint: '#1A3D32',
    mintDark: '#234A40',
    iconPrimary: '#2D9B7A',
    iconSecondary: '#93C5FD',
    iconInk: '#F9FAFB',
    statusBarStyle: 'light',
    tabBar: '#000000',
    tabBorder: '#262626',
    tabActive: '#2D9B7A',
    tabInactive: '#9CA3AF',
  },
};