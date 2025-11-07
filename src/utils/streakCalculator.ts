import { daysBetween, isToday } from './dateHelpers';
import type { Streak } from '@/types/models';

export const calculateCurrentStreak = (streak: Streak): number => {
  if (!streak.is_active) return 0;
  
  const lastCheckIn = streak.last_check_in ? new Date(streak.last_check_in) : null;
  
  if (!lastCheckIn) {
    return 0;
  }
  
  if (isToday(lastCheckIn)) {
    return streak.current_count;
  }
  
  const daysSinceCheckIn = daysBetween(lastCheckIn, new Date());
  
  if (daysSinceCheckIn > 1) {
    return 0;
  }
  
  return streak.current_count;
};

export const canCheckInToday = (streak: Streak): boolean => {
  if (!streak.last_check_in) return true;
  return !isToday(streak.last_check_in);
};

export const getStreakStatus = (streak: Streak): 'active' | 'danger' | 'broken' | 'new' => {
  if (!streak.last_check_in) return 'new';
  
  if (isToday(streak.last_check_in)) return 'active';
  
  const daysSinceCheckIn = daysBetween(new Date(streak.last_check_in), new Date());
  
  if (daysSinceCheckIn === 1) return 'danger';
  
  return 'broken';
};

export const calculateLevel = (totalXP: number): number => {
  return Math.floor(totalXP / 1000) + 1;
};

export const calculateXPProgress = (totalXP: number): { current: number; needed: number; percentage: number } => {
  const currentLevelXP = totalXP % 1000;
  const neededXP = 1000;
  const percentage = (currentLevelXP / neededXP) * 100;
  
  return {
    current: currentLevelXP,
    needed: neededXP,
    percentage: Math.min(percentage, 100),
  };
};

export const getFlameIntensity = (streakDays: number): number => {
  if (streakDays === 0) return 0;
  if (streakDays < 7) return 0.3;
  if (streakDays < 30) return 0.6;
  if (streakDays < 100) return 0.85;
  return 1;
};

export const getStreakColor = (streakDays: number): string => {
  if (streakDays === 0) return '#9CA3AF'; // Gray
  if (streakDays < 7) return '#FF6B35'; // Orange
  if (streakDays < 30) return '#4F46E5'; // Indigo
  if (streakDays < 100) return '#8B5CF6'; // Purple
  return '#10B981'; // Green
};

export const getStreakEmoji = (streakDays: number): string => {
  if (streakDays === 0) return '🌱';
  if (streakDays < 7) return '🔥';
  if (streakDays < 30) return '💪';
  if (streakDays < 100) return '⚡';
  return '🏆';
};

export const getMotivationalMessage = (streakDays: number): string => {
  if (streakDays === 0) return 'Start your journey today!';
  if (streakDays === 1) return 'Great start! Keep going!';
  if (streakDays < 7) return `${streakDays} days strong! You're building momentum!`;
  if (streakDays === 7) return '🎉 One week! You're unstoppable!';
  if (streakDays < 30) return `${streakDays} days of discipline! Keep pushing!`;
  if (streakDays === 30) return '🏆 One month! You're a warrior!';
  if (streakDays < 100) return `${streakDays} days! Elite level discipline!`;
  if (streakDays === 100) return '💎 100 DAYS! You're a legend!';
  return `${streakDays} days! Absolutely incredible!`;
};
