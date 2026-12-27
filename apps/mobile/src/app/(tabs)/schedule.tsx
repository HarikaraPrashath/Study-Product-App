import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppBrandHeader } from '@/components/app-brand-header';
import {
  CLASSES_BY_DAY,
  DATE_STRIP,
  DEFAULT_SELECTED_DAY_KEY,
  SCHEDULE_MONTH_LABEL,
  WEEK_RANGE_LABEL,
  WEEK_SCHEDULE,
  type DayClass,
  type WeekDayGroup,
} from '@/constants/schedule-data';
import { useScreenChrome } from '@/hooks/use-screen-chrome';

type ViewMode = 'day' | 'week';

function ViewToggle({
  mode,
  onChange,
}: {
  mode: ViewMode;
  onChange: (mode: ViewMode) => void;
}) {
  return (
    <View className="flex-row rounded-full bg-slate-200/80 p-1 dark:bg-neutral-800">
      <Pressable
        onPress={() => onChange('day')}
        className={`rounded-full px-4 py-1.5 ${
          mode === 'day' ? 'bg-white shadow-sm dark:bg-neutral-900' : ''
        }`}>
        <Text
          className={`text-sm font-semibold ${
            mode === 'day'
              ? 'text-auroze-ink dark:text-gray-50'
              : 'text-auroze-muted dark:text-gray-400'
          }`}>
          Day
        </Text>
      </Pressable>
      <Pressable
        onPress={() => onChange('week')}
        className={`rounded-full px-4 py-1.5 ${
          mode === 'week' ? 'bg-white shadow-sm dark:bg-neutral-900' : ''
        }`}>
        <Text
          className={`text-sm font-semibold ${
            mode === 'week'
              ? 'text-auroze-ink dark:text-gray-50'
              : 'text-auroze-muted dark:text-gray-400'
          }`}>
          Week
        </Text>
      </Pressable>
    </View>
  );
}

function DateStrip({
  selectedKey,
  onSelect,
}: {
  selectedKey: string;
  onSelect: (key: string) => void;
}) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerClassName="gap-2 pr-2">
      {DATE_STRIP.map((item) => {
        const selected = item.key === selectedKey;
        return (
          <Pressable
            key={item.key}
            onPress={() => onSelect(item.key)}
            className={`min-w-[52px] items-center rounded-2xl px-2 py-3 ${
              selected ? 'bg-teal-700 dark:bg-emerald-800' : 'bg-transparent'
            }`}>
            <Text
              className={`text-xs font-medium ${
                selected ? 'text-white' : 'text-auroze-muted dark:text-gray-400'
              }`}>
              {item.dow}
            </Text>
            <Text
              className={`mt-0.5 text-base font-bold ${
                selected ? 'text-white' : 'text-auroze-ink dark:text-gray-50'
              }`}>
              {item.day}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

function ClassTagRow({ tag }: { tag: NonNullable<DayClass['tag']> }) {
  if (tag.variant === 'badge') {
    return (
      <View className="rounded-full bg-teal-100 px-2.5 py-0.5 dark:bg-emerald-950">
        <Text className="text-xs font-semibold text-teal-800 dark:text-emerald-300">
          {tag.label}
        </Text>
      </View>
    );
  }

  return (
    <View className="flex-row items-center gap-1.5">
      <View className="h-2 w-2 rounded-full" style={{ backgroundColor: tag.color }} />
      <Text className="text-xs font-medium text-auroze-muted dark:text-gray-400">{tag.label}</Text>
    </View>
  );
}

function DayClassCard({ item }: { item: DayClass }) {
  return (
    <View className="overflow-hidden rounded-2xl border border-auroze-border bg-auroze-card dark:border-neutral-800 dark:bg-neutral-900">
      <View className="flex-row">
        <View className="w-1.5" style={{ backgroundColor: item.accentColor }} />
        <View className="flex-1 px-4 py-3.5">
          <Text className="text-sm font-semibold text-auroze-muted dark:text-gray-400">
            {item.timeRange}
          </Text>
          <View className="mt-2 flex-row flex-wrap items-center gap-2">
            {item.highlightUpNext ? (
              <View className="rounded-full bg-teal-100 px-2.5 py-0.5 dark:bg-emerald-950">
                <Text className="text-xs font-semibold text-teal-800 dark:text-emerald-300">
                  Up Next
                </Text>
              </View>
            ) : null}
            {item.tag ? <ClassTagRow tag={item.tag} /> : null}
          </View>
          <Text className="mt-2 text-base font-bold text-auroze-ink dark:text-gray-50">
            {item.title}
          </Text>
          <Text className="mt-0.5 text-sm text-auroze-muted dark:text-gray-400">{item.subtitle}</Text>
        </View>
      </View>
    </View>
  );
}

function WeekClassRow({
  item,
}: {
  item: WeekDayGroup['classes'][number];
}) {
  return (
    <View className="overflow-hidden rounded-xl border border-auroze-border bg-auroze-card dark:border-neutral-800 dark:bg-neutral-900">
      <View className="flex-row items-stretch">
        <View className="w-1.5" style={{ backgroundColor: item.accentColor }} />
        <View className="flex-1 flex-row items-center justify-between px-3 py-3">
          <View className="mr-2 flex-1">
            <Text className="font-semibold text-auroze-ink dark:text-gray-50">{item.title}</Text>
            <Text className="text-sm text-auroze-muted dark:text-gray-400">{item.room}</Text>
          </View>
          <Text className="text-xs font-medium text-auroze-muted dark:text-gray-400">
            {item.timeRange}
          </Text>
        </View>
      </View>
    </View>
  );
}

function DayEmptyState({ isSunday }: { isSunday?: boolean }) {
  return (
    <View className="mt-10 items-center px-6">
      <View className="h-28 w-28 items-center justify-center rounded-full bg-auroze-mint dark:bg-emerald-950">
        <Ionicons name="calendar-outline" size={44} color="#1B4D3E" />
      </View>
      <Text className="mt-6 text-xl font-bold text-auroze-ink dark:text-gray-50">
        No classes today
      </Text>
      <Text className="mt-2 text-center text-sm leading-5 text-auroze-muted dark:text-gray-400">
        {isSunday
          ? 'Your Sunday is clear. Catch up on tasks or tap + to add a study block.'
          : 'Nothing on the calendar for this day. Tap + to add a class or study block.'}
      </Text>
    </View>
  );
}

function WeekDaySection({ group }: { group: WeekDayGroup }) {
  if (group.weekendPlaceholder) {
    return (
      <View className="mt-4 flex-row items-center justify-between rounded-xl bg-auroze-mint px-4 py-3 dark:bg-emerald-950">
        <Text className="font-semibold text-auroze-ink dark:text-gray-50">{group.heading}</Text>
        <Text className="text-sm text-auroze-muted dark:text-gray-400">No scheduled classes</Text>
      </View>
    );
  }

  return (
    <View className="mt-5">
      <View className="mb-2 flex-row items-center justify-between">
        <View className="flex-row items-center gap-2">
          <Text className="font-bold text-auroze-ink dark:text-gray-50">{group.heading}</Text>
          {group.isToday ? (
            <View className="rounded-md bg-teal-100 px-2 py-0.5 dark:bg-emerald-900">
              <Text className="text-xs font-semibold text-teal-800 dark:text-emerald-300">Today</Text>
            </View>
          ) : null}
        </View>
        <Text className="text-sm text-auroze-muted dark:text-gray-400">
          {group.classCount} classes
        </Text>
      </View>
      <View className="gap-2">
        {group.classes.map((cls) => (
          <WeekClassRow key={cls.id} item={cls} />
        ))}
      </View>
    </View>
  );
}

export default function ScheduleScreen() {
  const { tabScrollBottomPadding, fabBottom } = useScreenChrome();
  const [viewMode, setViewMode] = useState<ViewMode>('day');
  const [selectedDayKey, setSelectedDayKey] = useState(DEFAULT_SELECTED_DAY_KEY);

  const dayClasses = CLASSES_BY_DAY[selectedDayKey] ?? [];
  const isEmptyDay = dayClasses.length === 0;
  const isSunday = selectedDayKey === '2026-12-06';

  return (
    <SafeAreaView className="flex-1 bg-auroze-surface dark:bg-black" edges={['top']}>
      <View className="flex-1">
        <ScrollView
          className="flex-1"
          contentContainerClassName="px-5 pt-2"
          contentContainerStyle={{ paddingBottom: tabScrollBottomPadding }}
          showsVerticalScrollIndicator={false}>
          <AppBrandHeader />

          <View className="mb-4 flex-row items-start justify-between">
            <View className="mr-3 flex-1">
              <Text className="text-3xl font-bold text-auroze-ink dark:text-gray-50">Schedule</Text>
              <Text className="mt-0.5 text-sm text-auroze-muted dark:text-gray-400">
                {viewMode === 'day' ? SCHEDULE_MONTH_LABEL : WEEK_RANGE_LABEL}
              </Text>
            </View>
            <ViewToggle mode={viewMode} onChange={setViewMode} />
          </View>

          {viewMode === 'day' ? (
            <>
              <DateStrip selectedKey={selectedDayKey} onSelect={setSelectedDayKey} />
              {isEmptyDay ? (
                <DayEmptyState isSunday={isSunday} />
              ) : (
                <View className="mt-4 gap-3">
                  {dayClasses.map((item) => (
                    <DayClassCard key={item.id} item={item} />
                  ))}
                </View>
              )}
            </>
          ) : (
            <View className="mt-1">
              {WEEK_SCHEDULE.map((group) => (
                <WeekDaySection key={group.key} group={group} />
              ))}
            </View>
          )}
        </ScrollView>

        <Pressable
          onPress={() => router.push('/add-subject')}
          style={{ bottom: fabBottom, right: 20 }}
          className="absolute h-14 w-14 items-center justify-center rounded-full bg-auroze-primaryDark shadow-lg active:opacity-90 dark:bg-emerald-900"
          accessibilityLabel="Add">
          <Ionicons name="add" size={30} color="#FFFFFF" />
        </Pressable>
      </View>
    </SafeAreaView>
  );
}