export type ClassTag = {
  label: string;
  variant: 'dot' | 'badge';
  color: string;
};

export type DayClass = {
  id: string;
  timeRange: string;
  tag?: ClassTag;
  title: string;
  subtitle: string;
  accentColor: string;
  highlightUpNext?: boolean;
};

export type WeekClass = {
  id: string;
  title: string;
  room: string;
  timeRange: string;
  accentColor: string;
};

export type WeekDayGroup = {
  key: string;
  heading: string;
  classCount?: number;
  isToday?: boolean;
  classes: WeekClass[];
  weekendPlaceholder?: boolean;
};

export const SCHEDULE_MONTH_LABEL = 'December 2026';
export const WEEK_RANGE_LABEL = 'Nov 30 – Dec 6, 2026';

export const DATE_STRIP = [
  { key: '2026-11-30', dow: 'Mon', day: 30 },
  { key: '2026-12-01', dow: 'Tue', day: 1 },
  { key: '2026-12-02', dow: 'Wed', day: 2 },
  { key: '2026-12-03', dow: 'Thu', day: 3 },
  { key: '2026-12-04', dow: 'Fri', day: 4 },
  { key: '2026-12-05', dow: 'Sat', day: 5 },
  { key: '2026-12-06', dow: 'Sun', day: 6 },
] as const;

export const DEFAULT_SELECTED_DAY_KEY = '2026-12-01';

export const CLASSES_BY_DAY: Record<string, DayClass[]> = {
  '2026-11-30': [
    {
      id: 'mon-1',
      timeRange: '09:00 – 10:30',
      title: 'Mathematics',
      subtitle: 'Hall A-102',
      accentColor: '#3B82F6',
    },
    {
      id: 'mon-2',
      timeRange: '14:00 – 15:30',
      title: 'Networks',
      subtitle: 'Engineering 105',
      accentColor: '#A855F7',
    },
  ],
  '2026-12-01': [
    {
      id: 'tue-1',
      timeRange: '08:30 – 10:00',
      tag: { label: 'Lecture', variant: 'dot', color: '#3B82F6' },
      title: 'Mathematics · Discrete Math',
      subtitle: 'Prof. Marcus Chen · Hall A-102',
      accentColor: '#3B82F6',
    },
    {
      id: 'tue-2',
      timeRange: '10:45 – 12:15',
      title: 'Database Systems · SQL Lab',
      subtitle: 'Dr. Elena Vance · Room B-204',
      accentColor: '#F97316',
      highlightUpNext: true,
    },
    {
      id: 'tue-3',
      timeRange: '14:00 – 15:30',
      tag: { label: 'Lab', variant: 'dot', color: '#14B8A6' },
      title: 'Programming · Data Structures',
      subtitle: 'Prof. David Park · CS Lab 3',
      accentColor: '#14B8A6',
    },
    {
      id: 'tue-4',
      timeRange: '16:00 – 17:30',
      tag: { label: 'Seminar', variant: 'dot', color: '#A855F7' },
      title: 'Networks · TCP/IP Routing',
      subtitle: 'Dr. Priya Nair · Engineering 105',
      accentColor: '#A855F7',
    },
  ],
  '2026-12-02': [
    {
      id: 'wed-1',
      timeRange: '09:00 – 10:30',
      title: 'Database Systems',
      subtitle: 'Room B-204',
      accentColor: '#F97316',
    },
    {
      id: 'wed-2',
      timeRange: '13:00 – 14:30',
      title: 'Programming',
      subtitle: 'CS Lab 3',
      accentColor: '#14B8A6',
    },
  ],
  '2026-12-03': [
    {
      id: 'thu-1',
      timeRange: '11:00 – 12:30',
      title: 'Networks',
      subtitle: 'Engineering 105',
      accentColor: '#A855F7',
    },
  ],
  '2026-12-04': [
    {
      id: 'fri-1',
      timeRange: '10:00 – 11:30',
      title: 'Programming',
      subtitle: 'CS Lab 3',
      accentColor: '#14B8A6',
    },
  ],
  '2026-12-05': [],
  '2026-12-06': [],
};

export const WEEK_SCHEDULE: WeekDayGroup[] = [
  {
    key: '2026-11-30',
    heading: 'Mon, Nov 30',
    classCount: 2,
    classes: [
      {
        id: 'w-mon-1',
        title: 'Mathematics',
        room: 'Hall A-102',
        timeRange: '09:00 – 10:30',
        accentColor: '#3B82F6',
      },
      {
        id: 'w-mon-2',
        title: 'Networks',
        room: 'Engineering 105',
        timeRange: '14:00 – 15:30',
        accentColor: '#A855F7',
      },
    ],
  },
  {
    key: '2026-12-01',
    heading: 'Tue, Dec 1',
    classCount: 3,
    isToday: true,
    classes: [
      {
        id: 'w-tue-1',
        title: 'Mathematics',
        room: 'Hall A-102',
        timeRange: '08:30 – 10:00',
        accentColor: '#3B82F6',
      },
      {
        id: 'w-tue-2',
        title: 'Database Systems',
        room: 'Room B-204',
        timeRange: '10:45 – 12:15',
        accentColor: '#F97316',
      },
      {
        id: 'w-tue-3',
        title: 'Programming',
        room: 'CS Lab 3',
        timeRange: '14:00 – 15:30',
        accentColor: '#14B8A6',
      },
    ],
  },
  {
    key: '2026-12-02',
    heading: 'Wed, Dec 2',
    classCount: 2,
    classes: [
      {
        id: 'w-wed-1',
        title: 'Database Systems',
        room: 'Room B-204',
        timeRange: '09:00 – 10:30',
        accentColor: '#F97316',
      },
      {
        id: 'w-wed-2',
        title: 'Programming',
        room: 'CS Lab 3',
        timeRange: '13:00 – 14:30',
        accentColor: '#14B8A6',
      },
    ],
  },
  {
    key: '2026-12-03',
    heading: 'Thu, Dec 3',
    classCount: 1,
    classes: [
      {
        id: 'w-thu-1',
        title: 'Networks',
        room: 'Engineering 105',
        timeRange: '11:00 – 12:30',
        accentColor: '#A855F7',
      },
    ],
  },
  {
    key: '2026-12-04',
    heading: 'Fri, Dec 4',
    classCount: 1,
    classes: [
      {
        id: 'w-fri-1',
        title: 'Programming',
        room: 'CS Lab 3',
        timeRange: '10:00 – 11:30',
        accentColor: '#14B8A6',
      },
    ],
  },
  {
    key: '2026-12-weekend',
    heading: 'Sat – Sun',
    weekendPlaceholder: true,
    classes: [],
  },
];