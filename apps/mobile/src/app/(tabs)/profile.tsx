import { Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemeToggleButton } from '@/components/theme-toggle-button';
import { useAppTheme } from '@/context/app-theme-context';

export default function ProfileScreen() {
  const { isDark, theme, setTheme } = useAppTheme();

  return (
    <SafeAreaView className="flex-1 bg-auroze-surface px-5 dark:bg-black" edges={['top']}>
      <View className="mt-4 flex-row items-center justify-between">
        <Text className="text-2xl font-bold text-auroze-ink dark:text-gray-50">Profile</Text>
        <ThemeToggleButton />
      </View>

      <View className="mt-8 rounded-2xl border border-auroze-border bg-auroze-card p-5 dark:border-neutral-800 dark:bg-neutral-900">
        <Text className="text-base font-semibold text-auroze-ink dark:text-gray-50">Appearance</Text>
        <Text className="mt-1 text-sm text-auroze-muted dark:text-gray-400">
          Currently using {isDark ? 'dark' : 'light'} mode
        </Text>

        <View className="mt-4 flex-row gap-3">
          <Pressable
            onPress={() => setTheme('light')}
            className={`flex-1 rounded-xl border py-3 ${
              theme === 'light'
                ? 'border-emerald-700 bg-emerald-50 dark:border-emerald-500 dark:bg-emerald-950'
                : 'border-auroze-border dark:border-neutral-700'
            }`}>
            <Text
              className={`text-center text-sm font-semibold ${
                theme === 'light'
                  ? 'text-emerald-900 dark:text-emerald-300'
                  : 'text-auroze-muted dark:text-gray-400'
              }`}>
              Light
            </Text>
          </Pressable>
          <Pressable
            onPress={() => setTheme('dark')}
            className={`flex-1 rounded-xl border py-3 ${
              theme === 'dark'
                ? 'border-emerald-700 bg-emerald-50 dark:border-emerald-500 dark:bg-emerald-950'
                : 'border-auroze-border dark:border-neutral-700'
            }`}>
            <Text
              className={`text-center text-sm font-semibold ${
                theme === 'dark'
                  ? 'text-emerald-900 dark:text-emerald-300'
                  : 'text-auroze-muted dark:text-gray-400'
              }`}>
              Dark
            </Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}