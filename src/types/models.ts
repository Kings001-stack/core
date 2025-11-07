import { Database } from './database.types';

export type Profile = Database['public']['Tables']['profiles']['Row'];
export type Habit = Database['public']['Tables']['habits']['Row'];
export type Streak = Database['public']['Tables']['streaks']['Row'];
export type Urge = Database['public']['Tables']['urges']['Row'];
export type Motivation = Database['public']['Tables']['motivations']['Row'];
export type Badge = Database['public']['Tables']['badges']['Row'];
export type UserBadge = Database['public']['Tables']['user_badges']['Row'];
export type UserStats = Database['public']['Tables']['user_stats']['Row'];

export type HabitWithStreak = Habit & {
  streak: Streak | null;
};

export type BadgeWithDetails = Badge & {
  earned: boolean;
  earnedAt?: string;
};

export type Mood = 'happy' | 'sad' | 'anxious' | 'angry' | 'stressed' | 'calm' | 'excited' | 'neutral';

export type ThemePreference = 'light' | 'dark' | 'auto';

export type BadgeRarity = 'common' | 'rare' | 'epic' | 'legendary';

export interface UrgeFormData {
  habit_id: string;
  intensity: number;
  mood: Mood | null;
  notes: string;
  photo_url?: string;
  acted_upon: boolean;
}

export interface HabitFormData {
  name: string;
  description?: string;
  icon: string;
  color: string;
}

export interface DailyQuote {
  id: string;
  quote: string;
  author: string | null;
}

export interface StreakData {
  habitId: string;
  habitName: string;
  currentStreak: number;
  longestStreak: number;
  lastCheckIn: string | null;
}

export interface UserProgress {
  level: number;
  xp: number;
  xpToNextLevel: number;
  progressPercentage: number;
}
