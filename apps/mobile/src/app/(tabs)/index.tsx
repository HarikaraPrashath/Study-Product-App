import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppBrandHeader } from '@/components/app-brand-header';
import { useAppTheme } from '@/context/app-theme-context';
import { useScreenChrome } from '@/hooks/use-screen-chrome';

const TIMETABLE = [
  {
    subject: 'Mathematics',
    place: 'Hall A-102',
    time: '08:30 – 10:00',
    dotClass: 'bg-auroze-accentBlue',
  },
  {
    subject: 'Database Systems',
    place: 'Room B-204',
    time: '10:45 – 12:15',
    dotClass: 'bg-auroze-accentOrange',
  },
  {
    subject: 'Programming',
    place: 'CS Lab 3',
    time: '14:00 – 15:30',
    dotClass: 'bg-auroze-accentTeal',
  },
] as const;

const TASKS = [
  {
    title: 'Discrete Math Problem Set 4',
    due: 'Due Today · 18:00',
    priority: 'High',
    badgeBg: 'bg-auroze-high',
    badgeText: 'text-auroze-highText',
  },
  {
    title: 'TCP/IP Subnetting Worksheet',
    due: 'Due Tomorrow',
    priority: 'Medium',
    badgeBg: 'bg-auroze-medium',
    badgeText: 'text-auroze-mediumText',
  },
] as const;

function SectionHeader({
  title,
  actionLabel,
}: {
  title: string;
  actionLabel?: string;
}) {
  return (
    <View className="mb-3 mt-6 flex-row items-center justify-between">
      <Text className="text-base font-bold text-auroze-ink dark:text-gray-50">{title}</Text>
      {actionLabel ? (
        <Pressable>
          <Text className="text-sm font-semibold text-auroze-primary dark:text-emerald-400">
            {actionLabel}
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
}

export default function HomeScreen() {
  const { colors } = useAppTheme();
  const { tabScrollBottomPadding, fabBottom } = useScreenChrome();

  return (
    <SafeAreaView className="flex-1 bg-auroze-surface dark:bg-black" edges={['top']}>
      <View className="flex-1">
        <ScrollView
          className="flex-1"
          contentContainerClassName="px-5 pt-2"
          contentContainerStyle={{ paddingBottom: tabScrollBottomPadding }}
          showsVerticalScrollIndicator={false}>
          <AppBrandHeader />

          <Text className="text-sm text-auroze-muted dark:text-gray-400">Tuesday, Dec 1, 2026</Text>
          <Text className="mt-1 text-2xl font-bold text-auroze-ink dark:text-gray-50">
            Good morning, Student!
          </Text>

          <View className="mt-5 flex-row gap-3">
            <View className="flex-1 flex-row items-center gap-3 rounded-2xl border border-auroze-border bg-auroze-card p-4 dark:border-neutral-800 dark:bg-neutral-900">
              <View className="h-10 w-10 items-center justify-center rounded-full bg-auroze-mint dark:bg-emerald-950">
                <Ionicons name="calendar-outline" size={20} color={colors.iconPrimary} />
              </View>
              <View>
                <Text className="text-2xl font-bold text-auroze-primary dark:text-emerald-400">3</Text>
                <Text className="text-xs text-auroze-muted dark:text-gray-400">
                  {"Today's classes"}
                </Text>
              </View>
            </View>
            <View className="flex-1 flex-row items-center gap-3 rounded-2xl border border-auroze-border bg-auroze-card p-4 dark:border-neutral-800 dark:bg-neutral-900">
              <View className="h-10 w-10 items-center justify-center rounded-full bg-blue-50 dark:bg-emerald-950">
                <Ionicons name="checkbox-outline" size={20} color={colors.iconSecondary} />
              </View>
              <View>
                <Text className="text-2xl font-bold text-auroze-ink dark:text-gray-50">4</Text>
                <Text className="text-xs text-auroze-muted dark:text-gray-400">Pending tasks</Text>
              </View>
            </View>
          </View>

          <SectionHeader title="Today's Focus" />
          <View className="rounded-2xl border border-auroze-border bg-auroze-card p-4 dark:border-neutral-800 dark:bg-neutral-900">
            <View className="mb-4 flex-row items-center gap-3">
              <View className="h-10 w-10 items-center justify-center rounded-full bg-auroze-mint dark:bg-emerald-950">
                <Ionicons name="timer-outline" size={20} color={colors.iconPrimary} />
              </View>
              <View>
                <Text className="font-semibold text-auroze-ink dark:text-gray-50">
                  Study Mathematics
                </Text>
                <Text className="text-sm text-auroze-muted dark:text-gray-400">25 min</Text>
              </View>
            </View>
            <Pressable className="flex-row items-center justify-center gap-2 rounded-xl bg-auroze-primaryDark py-3.5 active:opacity-90 dark:bg-emerald-900">
              <Ionicons name="play" size={18} color="#FFFFFF" />
              <Text className="text-base font-semibold text-white">Start a focus session</Text>
            </Pressable>
          </View>

          <SectionHeader title="Today's Timetable" actionLabel="See all" />
          <View className="gap-2.5">
            {TIMETABLE.map((item) => (
              <View
                key={item.subject}
                className="flex-row items-center gap-3 rounded-2xl border border-auroze-border bg-auroze-card p-4 dark:border-neutral-800 dark:bg-neutral-900">
                <View className={`h-2.5 w-2.5 rounded-full ${item.dotClass}`} />
                <View className="flex-1">
                  <Text className="font-semibold text-auroze-ink dark:text-gray-50">
                    {item.subject}
                  </Text>
                  <Text className="text-sm text-auroze-muted dark:text-gray-400">
                    {item.place} · {item.time}
                  </Text>
                </View>
              </View>
            ))}
          </View>

          <SectionHeader title="Upcoming Tasks" actionLabel="View tasks" />
          <View className="gap-2.5">
            {TASKS.map((task) => (
              <View
                key={task.title}
                className="flex-row items-center justify-between rounded-2xl border border-auroze-border bg-auroze-card p-4 dark:border-neutral-800 dark:bg-neutral-900">
                <View className="mr-3 flex-1">
                  <Text className="font-semibold text-auroze-ink dark:text-gray-50">
                    {task.title}
                  </Text>
                  <Text className="mt-0.5 text-sm text-auroze-muted dark:text-gray-400">
                    {task.due}
                  </Text>
                </View>
                <View className={`rounded-full px-3 py-1 ${task.badgeBg}`}>
                  <Text className={`text-xs font-semibold ${task.badgeText}`}>{task.priority}</Text>
                </View>
              </View>
            ))}
          </View>

          <SectionHeader title="Next Exam" />
          <View className="flex-row items-center justify-between rounded-2xl bg-auroze-mint p-4 dark:bg-emerald-950">
            <View className="flex-1 pr-3">
              <Text className="text-base font-bold text-auroze-ink dark:text-gray-50">
                Database Systems in 6 days
              </Text>
              <Text className="mt-1 text-sm text-auroze-muted dark:text-gray-400">
                Mon, Dec 7 · Hall C-101
              </Text>
            </View>
            <View className="rounded-lg bg-auroze-mintDark px-3 py-1.5 dark:bg-emerald-900">
              <Text className="text-sm font-bold text-auroze-primary dark:text-emerald-400">6d</Text>
            </View>
          </View>
        </ScrollView>

        <Pressable
          onPress={() => router.push('/add-subject')}
          style={{ bottom: fabBottom, right: 20 }}
          className="absolute h-14 w-14 items-center justify-center rounded-full bg-auroze-primaryDark shadow-lg active:opacity-90 dark:bg-emerald-900"
          accessibilityLabel="Add subject">
          <Ionicons name="add" size={30} color="#FFFFFF" />
        </Pressable>
      </View>
    </SafeAreaView>
  );
}