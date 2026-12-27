import { Ionicons } from '@expo/vector-icons';
import { Pressable } from 'react-native';

import { useAppTheme } from '@/context/app-theme-context';

export function ThemeToggleButton() {
  const { isDark, toggleTheme, colors } = useAppTheme();

  return (
    <Pressable
      onPress={toggleTheme}
      accessibilityRole="button"
      accessibilityLabel={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
      <Ionicons
        name={isDark ? 'sunny-outline' : 'moon-outline'}
        size={20}
        color={colors.iconInk}
      />
    </Pressable>
  );
}