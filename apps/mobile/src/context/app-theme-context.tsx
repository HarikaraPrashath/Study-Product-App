import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SystemUI from 'expo-system-ui';
import { useColorScheme } from 'nativewind';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { Appearance, Platform } from 'react-native';

import {
  AurozeThemes,
  THEME_STORAGE_KEY,
  type AurozeThemeColors,
  type ThemeName,
} from '@/constants/auroze-theme';

type AppThemeContextValue = {
  theme: ThemeName;
  isDark: boolean;
  colors: AurozeThemeColors;
  isReady: boolean;
  setTheme: (theme: ThemeName) => void;
  toggleTheme: () => void;
};

const AppThemeContext = createContext<AppThemeContextValue | null>(null);

async function persistTheme(theme: ThemeName) {
  await AsyncStorage.setItem(THEME_STORAGE_KEY, theme);
}

async function readStoredTheme(): Promise<ThemeName | null> {
  const stored = await AsyncStorage.getItem(THEME_STORAGE_KEY);
  if (stored === 'light' || stored === 'dark') {
    return stored;
  }
  return null;
}

function applyNativeChrome(theme: ThemeName, colors: AurozeThemeColors) {
  if (Platform.OS === 'android') {
    void SystemUI.setBackgroundColorAsync(colors.scene);
  }
  Appearance.setColorScheme(theme);
}

export function AppThemeProvider({ children }: { children: ReactNode }) {
  const { setColorScheme, colorScheme } = useColorScheme();
  const [theme, setThemeState] = useState<ThemeName>('dark');
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let mounted = true;

    (async () => {
      const stored = await readStoredTheme();
      const initial: ThemeName =
        stored ?? (Appearance.getColorScheme() === 'light' ? 'light' : 'dark');

      if (!mounted) {
        return;
      }

      setThemeState(initial);
      setColorScheme(initial);
      applyNativeChrome(initial, AurozeThemes[initial]);
      setIsReady(true);
    })();

    return () => {
      mounted = false;
    };
  }, [setColorScheme]);

  const setTheme = useCallback(
    (next: ThemeName) => {
      setThemeState(next);
      setColorScheme(next);
      applyNativeChrome(next, AurozeThemes[next]);
      void persistTheme(next);
    },
    [setColorScheme],
  );

  const toggleTheme = useCallback(() => {
    const next: ThemeName = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
  }, [setTheme, theme]);

  const resolvedTheme: ThemeName =
    colorScheme === 'light' || colorScheme === 'dark' ? colorScheme : theme;

  const value = useMemo<AppThemeContextValue>(
    () => ({
      theme: resolvedTheme,
      isDark: resolvedTheme === 'dark',
      colors: AurozeThemes[resolvedTheme],
      isReady,
      setTheme,
      toggleTheme,
    }),
    [isReady, resolvedTheme, setTheme, toggleTheme],
  );

  return <AppThemeContext.Provider value={value}>{children}</AppThemeContext.Provider>;
}

export function useAppTheme() {
  const context = useContext(AppThemeContext);
  if (!context) {
    throw new Error('useAppTheme must be used within AppThemeProvider');
  }
  return context;
}