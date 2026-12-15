// Demo data for the redesign. Portraits are AI-generated fictional people (demo only).
import type { ImageSourcePropType } from 'react-native';

export type Counselor = {
  id: string;
  name: string;
  photo: ImageSourcePropType;
  specialty: string;
  why: string; // one line, shown in lists
  reasons: string[]; // "[x]" lines on the profile
  next: string; // next free slot, shown in lists
  formats: ('video' | 'chat' | 'in person')[];
  slots: { day: string; time: string }[];
};

export type Student = {
  id: string;
  name: string;
  photo: ImageSourcePropType;
  why: string; // "home · what you share"
  status: 'online' | 'connected' | '';
  likeYou: boolean; // shown under the "like you" filter
  field: string;
  shared: string[];
  quote: string;
};

export type Post = {
  id: string;
  title: string;
  body: string;
  topic: Topic;
  replies: number;
  region: string;
  meToo: number;
};

export const topics = ['homesick', 'culture shift', 'study stress', 'small wins'] as const;
export type Topic = (typeof topics)[number];

export const me = { name: 'Jia', home: 'China', region: 'East Asia', languages: ['Mandarin', 'English'] };

export const counselors: Counselor[] = [
  {
    id: 'mei-lin', name: 'Dr. Mei Lin', photo: require('../../assets/people/meilin.jpg'),
    specialty: 'acculturation & anxiety', why: 'Mandarin · China · homesick', next: 'today 19:00',
    reasons: ['speaks Mandarin', 'grew up in China', 'focus: homesick'], formats: ['video', 'chat'],
    slots: [{ day: 'tue', time: '19:00' }, { day: 'wed', time: '17:00' }, { day: 'wed', time: '20:00' }, { day: 'thu', time: '18:00' }],
  },
  {
    id: 'aisha-khan', name: 'Ms. Aisha Khan', photo: require('../../assets/people/aisha.jpg'),
    specialty: 'depression & adjustment', why: 'culture shift · chat', next: 'wed 17:00',
    reasons: ['speaks Urdu & English', 'grew up in Pakistan', 'focus: culture shift'], formats: ['chat', 'video'],
    slots: [{ day: 'wed', time: '17:00' }, { day: 'thu', time: '10:00' }, { day: 'fri', time: '14:00' }, { day: 'mon', time: '09:00' }],
  },
  {
    id: 'ama-owusu', name: 'Dr. Ama Owusu', photo: require('../../assets/people/ama.jpg'),
    specialty: 'grief & cultural transition', why: 'Ghana · culture shift · grief', next: 'thu 12:00',
    reasons: ['speaks English & Twi', 'grew up in Ghana', 'focus: culture shift'], formats: ['video', 'in person'],
    slots: [{ day: 'thu', time: '12:00' }, { day: 'thu', time: '16:00' }, { day: 'fri', time: '11:00' }, { day: 'mon', time: '13:00' }],
  },
  {
    id: 'carlos-mendez', name: 'Mr. Carlos Mendez', photo: require('../../assets/people/carlos.jpg'),
    specialty: 'family & identity', why: 'family', next: 'fri 15:00',
    reasons: ['speaks Spanish & English', 'grew up in Mexico', 'focus: family'], formats: ['video'],
    slots: [{ day: 'fri', time: '15:00' }, { day: 'mon', time: '18:00' }, { day: 'tue', time: '12:00' }, { day: 'wed', time: '09:00' }],
  },
];

export const students: Student[] = [
  { id: 'tunde', name: 'Tunde', photo: require('../../assets/people/tunde.jpg'), why: 'Nigeria · your dorm', status: 'online', likeYou: true, field: 'Nigeria · economics', shared: ['your dorm', 'first winter abroad', 'late-night cooking'], quote: 'Always down for jollof and a study session.' },
  { id: 'priya', name: 'Priya', photo: require('../../assets/people/priya.jpg'), why: 'India · first winter away', status: 'online', likeYou: true, field: 'India · biology', shared: ['first winter away', 'calls home on Sundays', 'early classes'], quote: 'Looking for a walking buddy between labs.' },
  { id: 'kenji', name: 'Kenji', photo: require('../../assets/people/kenji.jpg'), why: 'Japan · also studies late', status: 'online', likeYou: true, field: 'Japan · engineering', shared: ['first winter abroad', 'East Asian home', 'drawing'], quote: 'Up for a study session or a sketch walk.' },
  { id: 'diego', name: 'Diego', photo: require('../../assets/people/diego.jpg'), why: 'Mexico · cooks to feel at home', status: 'connected', likeYou: false, field: 'Mexico · architecture', shared: ['cooking', 'big family back home'], quote: 'I make too much food. Come eat.' },
  { id: 'lina', name: 'Lina', photo: require('../../assets/people/lina.jpg'), why: 'Brazil · sunday fútbol', status: '', likeYou: false, field: 'Brazil · computer science', shared: ['sunday fútbol', 'computer science'], quote: 'Sunday fútbol, everyone welcome.' },
  { id: 'amira', name: 'Amira', photo: require('../../assets/people/amira.jpg'), why: 'Egypt · psychology', status: '', likeYou: false, field: 'Egypt · psychology', shared: ['reading', 'volunteering'], quote: 'Ask me for book recommendations.' },
];

export const posts: Post[] = [
  { id: 'sunday-calls', title: 'Sunday calls make Monday easier', body: 'I call my mom before dinner on Sundays. Nothing big. Mondays feel lighter now.', topic: 'homesick', replies: 2, region: 'East Asia', meToo: 31 },
  { id: 'ask-in-class', title: 'Learning to ask for help in class', body: 'Professors here expect you to interrupt. It took me a whole semester to try.', topic: 'culture shift', replies: 1, region: 'West Africa', meToo: 18 },
  { id: 'language-exchange', title: 'I went to the language exchange', body: 'Almost left at the door. Stayed an hour.', topic: 'small wins', replies: 0, region: 'Latin America', meToo: 12 },
  { id: 'study-breaks', title: 'A study routine with real breaks', body: '50 minutes on, 10 off, and a walk after lunch.', topic: 'study stress', replies: 0, region: 'South Asia', meToo: 9 },
];

export const replies: Record<string, { body: string; region: string }[]> = {
  'sunday-calls': [
    { body: 'Same with my dad. We watch the same match on video.', region: 'South Asia' },
    { body: 'Stealing this. Thank you.', region: 'Latin America' },
  ],
};

export const moods = ['homesick', 'anxious', 'lonely', 'stressed', 'okay', 'hopeful'] as const;
