import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';

import { useAppTheme } from '@/context/app-theme-context';

export function AppBrandHeader() {
  const { colors, isDark, toggleTheme } = useAppTheme();

  return (
    <View className="mb-4 flex-row items-center justify-between">
      <View className="flex-row items-center gap-3">
        <View className="h-11 w-11 items-center justify-center rounded-xl bg-auroze-mint dark:bg-emerald-950">
          <Ionicons name="school" size={22} color={colors.iconPrimary} />
        </View>
        <View>
          <Text className="text-lg font-bold tracking-wide text-auroze-ink dark:text-gray-50">
            AUROZE
          </Text>
          <Text className="text-xs text-auroze-muted dark:text-gray-400">Study Smarter</Text>
        </View>
      </View>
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
    </View>
  );
}