import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function FocusScreen() {
  return (
    <SafeAreaView className="flex-1 items-center justify-center bg-auroze-surface dark:bg-black">
      <View className="rounded-2xl border border-auroze-border bg-auroze-card px-8 py-6 dark:border-neutral-800 dark:bg-neutral-900">
        <Text className="text-lg font-semibold text-auroze-ink dark:text-gray-50">Focus</Text>
        <Text className="mt-1 text-sm text-auroze-muted dark:text-gray-400">Coming soon</Text>
      </View>
    </SafeAreaView>
  );
}