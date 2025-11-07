export const COLORS = {
  CORE_INDIGO: '#4F46E5',
  FLAME_ORANGE: '#FF6B35',
  GROWTH_GREEN: '#10B981',
  NEUTRAL_GRAY: '#737373',
  ERROR_RED: '#EF4444',
  WARNING_YELLOW: '#F59E0B',
  SUCCESS_GREEN: '#10B981',
} as const;

export const ANIMATION_CONFIG = {
  SPRING: {
    stiffness: 180,
    damping: 20,
    mass: 1,
  },
  SPRING_HEAVY: {
    stiffness: 120,
    damping: 15,
    mass: 1.5,
  },
  SPRING_LIGHT: {
    stiffness: 250,
    damping: 25,
    mass: 0.8,
  },
  TIMING: {
    duration: 300,
  },
} as const;

export const XP_VALUES = {
  DAILY_CHECK_IN: 10,
  URGE_LOGGED: 5,
  URGE_RESISTED: 20,
  STREAK_MILESTONE: (days: number) => days * 10,
} as const;

export const XP_PER_LEVEL = 1000;

export const HABIT_ICONS = [
  'flame',
  'heart',
  'star',
  'shield',
  'bolt',
  'trophy',
  'target',
  'rocket',
  'diamond',
  'crown',
] as const;

export const HABIT_COLORS = [
  '#4F46E5', // Indigo
  '#FF6B35', // Orange
  '#10B981', // Green
  '#F59E0B', // Yellow
  '#EF4444', // Red
  '#8B5CF6', // Purple
  '#06B6D4', // Cyan
  '#EC4899', // Pink
] as const;

export const MOODS = [
  { id: 'happy', emoji: '😊', label: 'Happy' },
  { id: 'sad', emoji: '😢', label: 'Sad' },
  { id: 'anxious', emoji: '😰', label: 'Anxious' },
  { id: 'angry', emoji: '😠', label: 'Angry' },
  { id: 'stressed', emoji: '😫', label: 'Stressed' },
  { id: 'calm', emoji: '😌', label: 'Calm' },
  { id: 'excited', emoji: '🤩', label: 'Excited' },
  { id: 'neutral', emoji: '😐', label: 'Neutral' },
] as const;

export const BADGE_RARITY_COLORS = {
  common: '#9CA3AF',
  rare: '#3B82F6',
  epic: '#A855F7',
  legendary: '#F59E0B',
} as const;

export const FALLBACK_QUOTES = [
  {
    quote: 'Discipline is choosing between what you want now and what you want most.',
    author: 'Abraham Lincoln',
  },
  {
    quote: 'The only way out is through.',
    author: 'Robert Frost',
  },
  {
    quote: 'Every moment is a fresh beginning.',
    author: 'T.S. Eliot',
  },
  {
    quote: 'Fall seven times, stand up eight.',
    author: 'Japanese Proverb',
  },
  {
    quote: 'You are stronger than your urges.',
    author: 'Unknown',
  },
] as const;

export const NOTIFICATION_TYPES = {
  DAILY_REMINDER: 'daily_reminder',
  STREAK_DANGER: 'streak_danger',
  BADGE_UNLOCKED: 'badge_unlocked',
  MILESTONE_REACHED: 'milestone_reached',
} as const;

export const STORAGE_KEYS = {
  AUTH_TOKEN: 'core_auth_token',
  USER_PREFERENCES: 'core_user_prefs',
  OFFLINE_QUEUE: 'core_offline_queue',
} as const;
