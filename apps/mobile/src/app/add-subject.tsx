import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemeToggleButton } from '@/components/theme-toggle-button';
import { useAppTheme } from '@/context/app-theme-context';

const COLOR_TAGS = [
  { id: 'teal', color: '#14B8A6' },
  { id: 'blue', color: '#3B82F6' },
  { id: 'orange', color: '#F97316' },
  { id: 'purple', color: '#A855F7' },
  { id: 'green', color: '#22C55E' },
  { id: 'red', color: '#EF4444' },
  { id: 'pink', color: '#EC4899' },
  { id: 'yellow', color: '#EAB308' },
  { id: 'indigo', color: '#6366F1' },
  { id: 'cyan', color: '#06B6D4' },
  { id: 'rose', color: '#F43F5E' },
  { id: 'lime', color: '#84CC16' },
  { id: 'amber', color: '#F59E0B' },
  { id: 'violet', color: '#8B5CF6' },
  { id: 'sky', color: '#0EA5E9' },
  { id: 'slate', color: '#64748B' },
] as const;

function FieldLabel({ children }: { children: string }) {
  return (
    <Text className="mb-2 text-sm font-semibold text-auroze-ink dark:text-gray-50">{children}</Text>
  );
}

function FormField({
  icon,
  leading,
  value,
  placeholder,
  keyboardType = 'default',
  className = '',
}: {
  icon?: keyof typeof Ionicons.glyphMap;
  leading?: string;
  value: string;
  placeholder?: string;
  keyboardType?: 'default' | 'numeric';
  className?: string;
}) {
  const { colors } = useAppTheme();

  return (
    <View
      className={`flex-row items-center gap-3 rounded-2xl bg-slate-100 px-4 py-3.5 dark:bg-neutral-900 ${className}`}>
      {leading ? (
        <Text className="text-base font-semibold text-auroze-muted dark:text-gray-400">{leading}</Text>
      ) : icon ? (
        <Ionicons name={icon} size={20} color={colors.muted} />
      ) : null}
      <TextInput
        className="flex-1 text-base text-auroze-ink dark:text-gray-50"
        defaultValue={value}
        placeholder={placeholder}
        placeholderTextColor={colors.muted}
        keyboardType={keyboardType}
      />
    </View>
  );
}

export default function AddSubjectScreen() {
  const { colors } = useAppTheme();
  const [selectedColor, setSelectedColor] = useState<(typeof COLOR_TAGS)[number]['id']>('teal');

  return (
    <SafeAreaView className="flex-1 bg-auroze-surface dark:bg-black" edges={['top', 'bottom']}>
      <View className="flex-1 px-5">
        <View className="mb-6 flex-row items-center justify-between pt-2">
          <Pressable
            onPress={() => router.back()}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            className="h-10 w-10 items-center justify-center rounded-full border border-auroze-border bg-auroze-card dark:border-neutral-800 dark:bg-neutral-900">
            <Ionicons name="arrow-back" size={22} color={colors.iconInk} />
          </Pressable>
          <Text className="text-lg font-bold text-auroze-ink dark:text-gray-50">Add subject</Text>
          <ThemeToggleButton />
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerClassName="pb-8">
          <FieldLabel>Subject name</FieldLabel>
          <FormField icon="book-outline" value="Operating Systems" />

          <View className="mt-4">
            <FieldLabel>Subject code</FieldLabel>
            <FormField leading="#" value="CS 304" />
          </View>

          <View className="mt-4">
            <FieldLabel>Color tag</FieldLabel>
            <View className="flex-row flex-wrap gap-3">
              {COLOR_TAGS.map((tag) => {
                const selected = selectedColor === tag.id;
                return (
                  <Pressable
                    key={tag.id}
                    onPress={() => setSelectedColor(tag.id)}
                    accessibilityRole="button"
                    accessibilityState={{ selected }}
                    className="h-10 w-10 items-center justify-center rounded-full"
                    style={{
                      backgroundColor: tag.color,
                      borderWidth: selected ? 2 : 0,
                      borderColor: selected ? '#0F766E' : 'transparent',
                    }}>
                    {selected ? <Ionicons name="checkmark" size={20} color="#FFFFFF" /> : null}
                  </Pressable>
                );
              })}
            </View>
          </View>
        </ScrollView>

        <Pressable
          onPress={() => router.back()}
          className="mb-2 flex-row items-center justify-center gap-2 rounded-2xl bg-teal-700 py-4 active:opacity-90 dark:bg-emerald-800">
          <Ionicons name="checkmark-circle-outline" size={22} color="#FFFFFF" />
          <Text className="text-base font-bold text-white">Save subject</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}