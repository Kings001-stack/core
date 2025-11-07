// =====================================================
// CORE RECOVERY APP - DESIGN SYSTEM CONSTANTS
// Expo SDK 54 | November 2025
// =====================================================

// Color System - Recovery-Focused Palette with WCAG AAA Compliance
export const COLORS = {
  // Primary - Calmer Indigo (Trust & Discipline)
  CORE_INDIGO: '#4338CA',
  CORE_INDIGO_DARK: '#312E81',
  CORE_INDIGO_LIGHT: '#818CF8',
  
  // Secondary - Ember Orange (Energy & Awareness)
  FLAME_ORANGE: '#F97316',
  FLAME_EMBER: '#EA580C',
  FLAME_LIGHT: '#FDBA74',
  
  // Success - Jade Green (Growth & Recovery)
  GROWTH_GREEN: '#22C55E',
  GROWTH_JADE: '#10B981',
  GROWTH_LIGHT: '#86EFAC',
  
  // Accent - Teal (Trust & Calm)
  TRUST_TEAL: '#14B8A6',
  TRUST_CYAN: '#06B6D4',
  
  // Neutrals - Enhanced for Dark Mode
  NEUTRAL_50: '#FAFAFA',
  NEUTRAL_100: '#F5F5F5',
  NEUTRAL_200: '#E5E5E5',
  NEUTRAL_300: '#D4D4D4',
  NEUTRAL_400: '#A3A3A3',
  NEUTRAL_500: '#737373',
  NEUTRAL_600: '#525252',
  NEUTRAL_700: '#404040',
  NEUTRAL_800: '#262626',
  NEUTRAL_900: '#171717',
  NEUTRAL_950: '#0A0A0A',
  
  // Surface Colors (Glassmorphism)
  SURFACE_LIGHT: 'rgba(255, 255, 255, 0.1)',
  SURFACE_DARK: 'rgba(31, 41, 55, 0.8)',
  
  // Semantic Colors
  ERROR_RED: '#EF4444',
  WARNING_YELLOW: '#F59E0B',
  INFO_BLUE: '#3B82F6',
  SUCCESS: '#22C55E',
} as const;

// Gradient Presets - Emotional Recovery Themes
export const GRADIENTS = {
  TRIUMPH: ['#4338CA', '#6366F1', '#22D3EE'] as const,
  CALM: ['#14B8A6', '#06B6D4', '#0EA5E9'] as const,
  FOCUS: ['#312E81', '#4338CA', '#6366F1'] as const,
  RENEW: ['#10B981', '#22C55E', '#86EFAC'] as const,
  ENERGY: ['#F97316', '#FB923C', '#FDBA74'] as const,
  SUNSET: ['#F97316', '#EC4899', '#A855F7'] as const,
  AURORA: ['#6366F1', '#8B5CF6', '#EC4899'] as const,
} as const;

// Animation Configuration - Refined Spring Presets
export const ANIMATION_CONFIG = {
  // Micro-interactions (button press, toggle)
  MICRO: {
    stiffness: 320,
    damping: 28,
    mass: 0.5,
  },
  // Standard interactions (card expand, slide)
  STANDARD: {
    stiffness: 180,
    damping: 22,
    mass: 1,
  },
  // Modal & overlay animations
  MODAL: {
    stiffness: 180,
    damping: 22,
    mass: 1.2,
  },
  // Gesture settle (drag release, swipe)
  GESTURE: {
    stiffness: 220,
    damping: 26,
    mass: 0.8,
  },
  // Heavy elements (full screen transitions)
  HEAVY: {
    stiffness: 120,
    damping: 18,
    mass: 1.5,
  },
  // Light & playful (confetti, badges)
  LIGHT: {
    stiffness: 280,
    damping: 25,
    mass: 0.6,
  },
  // Smooth timing animation
  TIMING: {
    duration: 400,
    easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
  },
  // Quick timing
  TIMING_FAST: {
    duration: 200,
    easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
  },
} as const;

// Lottie Animation Registry
export const LOTTIE_ANIMATIONS = {
  // Onboarding
  WELCOME_HERO: require('../../assets/lottie/onboarding/welcome-hero.json'),
  BREATHING_CIRCLE: require('../../assets/lottie/onboarding/breathing-circle.json'),
  GROWTH_SPROUT: require('../../assets/lottie/onboarding/growth-sprout.json'),
  
  // Success & Celebrations
  CONFETTI_BURST: require('../../assets/lottie/celebrations/confetti-burst.json'),
  FIREWORKS: require('../../assets/lottie/celebrations/fireworks.json'),
  BADGE_UNLOCK: require('../../assets/lottie/celebrations/badge-unlock.json'),
  STAR_SHINE: require('../../assets/lottie/celebrations/star-shine.json'),
  TROPHY_GLOW: require('../../assets/lottie/celebrations/trophy-glow.json'),
  
  // Dashboard Elements
  FLAME_ANIMATED: require('../../assets/lottie/dashboard/flame-animated.json'),
  PROGRESS_RING: require('../../assets/lottie/dashboard/progress-ring.json'),
  PULSE_AURA: require('../../assets/lottie/dashboard/pulse-aura.json'),
  
  // Empty States
  EMPTY_HABITS: require('../../assets/lottie/empty-states/empty-habits.json'),
  EMPTY_URGES: require('../../assets/lottie/empty-states/empty-urges.json'),
  HOPEFUL_SPROUT: require('../../assets/lottie/empty-states/hopeful-sprout.json'),
  
  // Loading States
  BREATHING_ORB: require('../../assets/lottie/loading/breathing-orb.json'),
  SPINNER_CALM: require('../../assets/lottie/loading/spinner-calm.json'),
  
  // Urge Logger
  INTENSITY_WAVE: require('../../assets/lottie/urge-logger/intensity-wave.json'),
  MOOD_TRANSITION: require('../../assets/lottie/urge-logger/mood-transition.json'),
} as const;

// XP & Gamification
export const XP_VALUES = {
  DAILY_CHECK_IN: 10,
  URGE_LOGGED: 5,
  URGE_RESISTED: 20,
  HABIT_CREATED: 15,
  WEEK_COMPLETE: 50,
  MONTH_COMPLETE: 200,
  STREAK_MILESTONE: (days: number) => days * 10,
} as const;

export const XP_PER_LEVEL = 1000;

// Habit Configuration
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
  'lotus',
  'mountain',
] as const;

export const HABIT_COLORS = [
  '#4338CA', // Indigo
  '#F97316', // Ember
  '#22C55E', // Jade
  '#14B8A6', // Teal
  '#EC4899', // Pink
  '#8B5CF6', // Purple
  '#06B6D4', // Cyan
  '#F59E0B', // Amber
] as const;

// Mood Configuration
export const MOODS = [
  { id: 'calm', emoji: '😌', label: 'Calm', color: '#14B8A6' },
  { id: 'happy', emoji: '😊', label: 'Happy', color: '#22C55E' },
  { id: 'excited', emoji: '🤩', label: 'Excited', color: '#F59E0B' },
  { id: 'neutral', emoji: '😐', label: 'Neutral', color: '#737373' },
  { id: 'anxious', emoji: '😰', label: 'Anxious', color: '#F97316' },
  { id: 'stressed', emoji: '😫', label: 'Stressed', color: '#EF4444' },
  { id: 'sad', emoji: '😢', label: 'Sad', color: '#6366F1' },
  { id: 'angry', emoji: '😠', label: 'Angry', color: '#DC2626' },
] as const;

// Badge System
export const BADGE_RARITY_COLORS = {
  common: '#9CA3AF',
  rare: '#3B82F6',
  epic: '#A855F7',
  legendary: '#F59E0B',
} as const;

export const BADGE_RARITY_GRADIENTS = {
  common: ['#9CA3AF', '#6B7280'],
  rare: ['#3B82F6', '#2563EB'],
  epic: ['#A855F7', '#9333EA'],
  legendary: ['#F59E0B', '#D97706', '#F97316'],
} as const;

// Motivational Quotes
export const FALLBACK_QUOTES = [
  {
    quote: 'Discipline is choosing between what you want now and what you want most.',
    author: 'Abraham Lincoln',
    category: 'discipline',
  },
  {
    quote: 'The only way out is through.',
    author: 'Robert Frost',
    category: 'perseverance',
  },
  {
    quote: 'Every moment is a fresh beginning.',
    author: 'T.S. Eliot',
    category: 'recovery',
  },
  {
    quote: 'Fall seven times, stand up eight.',
    author: 'Japanese Proverb',
    category: 'resilience',
  },
  {
    quote: 'You are stronger than your urges.',
    author: 'Unknown',
    category: 'strength',
  },
  {
    quote: 'One day at a time.',
    author: 'AA Motto',
    category: 'recovery',
  },
  {
    quote: 'Healing is not linear.',
    author: 'Unknown',
    category: 'recovery',
  },
  {
    quote: 'Small progress is still progress.',
    author: 'Unknown',
    category: 'motivation',
  },
] as const;

// Notification Types
export const NOTIFICATION_TYPES = {
  DAILY_REMINDER: 'daily_reminder',
  STREAK_DANGER: 'streak_danger',
  BADGE_UNLOCKED: 'badge_unlocked',
  MILESTONE_REACHED: 'milestone_reached',
  WEEKLY_SUMMARY: 'weekly_summary',
} as const;

// Storage Keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'core_auth_token',
  USER_PREFERENCES: 'core_user_prefs',
  OFFLINE_QUEUE: 'core_offline_queue',
  ANIMATION_CACHE: 'core_animation_cache',
  THEME_MODE: 'core_theme_mode',
} as const;

// Accessibility
export const REDUCED_MOTION_SPRING = {
  stiffness: 500,
  damping: 50,
  mass: 0.3,
} as const;

export const HAPTIC_PATTERNS = {
  LIGHT: 'light',
  MEDIUM: 'medium',
  HEAVY: 'heavy',
  SUCCESS: 'success',
  WARNING: 'warning',
  ERROR: 'error',
  SELECTION: 'selection',
} as const;
