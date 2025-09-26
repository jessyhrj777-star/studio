import { PlaceHolderImages } from './placeholder-images';

export const mockMoodData = [
  { date: '2024-07-01', mood: 4, label: 'Happy' },
  { date: '2024-07-02', mood: 3, label: 'Neutral' },
  { date: '2024-07-03', mood: 2, label: 'Sad' },
  { date: '2024-07-04', mood: 5, label: 'Excited' },
  { date: '2024-07-05', mood: 4, label: 'Happy' },
  { date: '2024-07-06', mood: 3, label: 'Neutral' },
  { date: '2024-07-07', mood: 4, label: 'Happy' },
];

export const mockSleepData = [
  { date: 'Mon', hours: 7.5 },
  { date: 'Tue', hours: 6 },
  { date: 'Wed', hours: 8 },
  { date: 'Thu', hours: 7 },
  { date: 'Fri', hours: 6.5 },
  { date: 'Sat', hours: 9 },
  { date: 'Sun', hours: 8.5 },
];

export const mockWorkData = [
  { date: 'Mon', hours: 8 },
  { date: 'Tue', hours: 8.5 },
  { date: 'Wed', hours: 9 },
  { date: 'Thu', hours: 7 },
  { date: 'Fri', hours: 8 },
  { date: 'Sat', hours: 2 },
  { date: 'Sun', hours: 0 },
];

export const mockFoodData = [
  { date: 'Mon', minutes: 60 },
  { date: 'Tue', minutes: 75 },
  { date: 'Wed', minutes: 65 },
  { date: 'Thu', minutes: 80 },
  { date: 'Fri', minutes: 70 },
  { date: 'Sat', minutes: 90 },
  { date: 'Sun', minutes: 85 },
];

export const mockWaterData = [
  { date: '2024-07-01', liters: 1.5 },
  { date: '2024-07-02', liters: 2 },
  { date: '2024-07-03', liters: 1.8 },
  { date: '2024-07-04', liters: 2.2 },
  { date: '2024-07-05', liters: 2.5 },
  { date: '2024-07-06', liters: 2.1 },
  { date: '2024-07-07', liters: 2.3 },
];

export const mockArticles = [
  {
    id: '1',
    title: 'Understanding Your Menstrual Cycle',
    excerpt: 'Learn about the phases of your cycle and how they affect your body and mind.',
    image: PlaceHolderImages.find(p => p.id === 'article-1'),
  },
  {
    id: '2',
    title: 'Nutrition for Hormonal Balance',
    excerpt: 'Discover foods that can help you maintain hormonal balance and overall wellness.',
    image: PlaceHolderImages.find(p => p.id === 'article-3'),
  },
  {
    id: '3',
    title: 'Mindfulness and Mental Health',
    excerpt: 'Techniques to manage stress and improve your mental clarity.',
    image: PlaceHolderImages.find(p => p.id === 'article-2'),
  },
  {
    id: '4',
    title: 'The Importance of Sleep for Women',
    excerpt: 'Why sleep is crucial for your health and tips for getting a better night\'s rest.',
    image: PlaceHolderImages.find(p => p.id === 'article-4'),
  },
];

export const mockForumPosts = [
  {
    id: '1',
    author: 'Elena',
    title: 'Any tips for dealing with PMS fatigue?',
    content: 'I get so tired the week before my period. It makes it hard to focus on work. What do you all do to manage this?',
    comments: 12,
    likes: 34,
    createdAt: '2 days ago',
  },
  {
    id: '2',
    author: 'Sophie',
    title: 'Looking for a good iron supplement',
    content: 'My doctor recommended I take an iron supplement. Does anyone have a brand they love that doesn\'t cause stomach issues?',
    comments: 8,
    likes: 21,
    createdAt: '5 days ago',
  },
   {
    id: '3',
    author: 'Maria',
    title: 'Best exercises for the luteal phase?',
    content: 'I want to stay active but my energy levels dip so much during my luteal phase. What kind of workouts do you find effective?',
    comments: 15,
    likes: 42,
    createdAt: '1 week ago',
  },
];

export const mockAppointments = [
  {
    id: '1',
    date: new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate() + 3, 10, 30),
    doctor: 'Dr. Emily Carter',
    reason: 'Annual Check-up',
  },
  {
    id: '2',
    date: new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate() + 14, 14, 0),
    doctor: 'Dr. Sarah Jenkins',
    reason: 'Follow-up Consultation',
  },
  {
    id: '3',
    date: new Date(new Date().getFullYear(), new Date().getMonth() + 1, new Date().getDate(), 9, 0),
    doctor: 'Dr. Emily Carter',
    reason: 'Hormone Level Test',
  }
];
