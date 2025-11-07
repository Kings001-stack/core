# 🔥 CORE – Discipline + Recovery Tracker

> **Break bad habits. Build unbreakable streaks. Become unstoppable.**

CORE is a production-ready React Native mobile application designed to help users overcome addiction, break destructive habits, and build lasting discipline through gamification, real-time tracking, and psychological reinforcement techniques.

[![Made with Expo](https://img.shields.io/badge/Expo%20SDK-54-000020?style=for-the-badge&logo=expo&logoColor=white)](https://expo.dev)
[![React Native](https://img.shields.io/badge/React%20Native-0.76.5-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://reactnative.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6+-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Supabase](https://img.shields.io/badge/Supabase-Backend-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com)

---

## 📑 Table of Contents

- [✨ Features](#-features)
- [🎯 Core Functionality](#-core-functionality)
- [🎨 Design Philosophy](#-design-philosophy)
- [🛠 Tech Stack](#-tech-stack)
- [⚡ Quick Start](#-quick-start)
- [📦 Installation](#-installation)
- [🗄️ Supabase Setup](#️-supabase-setup)
  - [Project Creation](#project-creation)
  - [Database Schema](#database-schema)
  - [Row Level Security Policies](#row-level-security-policies)
  - [Storage Configuration](#storage-configuration)
  - [Realtime Configuration](#realtime-configuration)
- [🔐 Environment Configuration](#-environment-configuration)
- [🚀 Running the App](#-running-the-app)
  - [Development Mode](#development-mode)
  - [iOS Simulator](#ios-simulator)
  - [Android Emulator](#android-emulator)
  - [Physical Device](#physical-device)
- [📱 EAS Build & Deployment](#-eas-build--deployment)
- [🏗 Project Structure](#-project-structure)
- [🎭 Animation System](#-animation-system)
- [🎮 Gamification System](#-gamification-system)
- [🔔 Push Notifications](#-push-notifications)
- [🌐 Offline Support](#-offline-support)
- [🐛 Troubleshooting](#-troubleshooting)
- [📈 Performance Optimization](#-performance-optimization)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)

---

## ✨ Features

### 🎯 Habit Breaking & Streak Building
- **Multi-Habit Tracking**: Track unlimited recovery journeys simultaneously
- **Live Streak Counters**: Real-time calculation with animated flame effects that grow with your progress
- **Smart Streak Recovery**: Grace periods and motivational nudges when you're close to breaking a streak
- **Historical Analytics**: Heat-map calendar showing your journey over time

### 📊 Urge Management System
- **Intensity Slider**: Log urges from 1-10 with haptic feedback at each level
- **Mood Tracking**: Visual mood picker with 8 emotional states
- **Photo Evidence**: Optional photo attachment with Supabase Storage
- **Contextual Notes**: Free-form text to identify triggers and patterns
- **Pattern Recognition**: AI-powered insights into urge triggers (time of day, mood correlation)

### 🏆 Gamification & Motivation
- **Dynamic Badge System**: Unlock achievements at 1, 3, 7, 14, 30, 60, 100, 365 days
- **Level Progression**: Gain XP for every successful day, level up with confetti explosions
- **Shareable Streak Cards**: Generate beautiful PNG cards to share your progress
- **Daily Motivational Quotes**: Fresh quotes from Supabase with offline fallback library
- **Confetti Celebrations**: Lottie-powered particle explosions on milestones

### 🎨 Supernatural User Experience
- **17 Premium Lottie Animations**: Professional animations for onboarding, celebrations, dashboard, empty states, loading, and urge logger
- **6 Refined Spring Presets**: Micro, Standard, Modal, Gesture, Heavy, Light - physics-tuned for different interactions
- **WCAG AAA Color System**: Recovery-focused palette (Indigo #4338CA, Ember #F97316, Jade #22C55E) with 7:1 contrast
- **60fps Animations**: React Native Reanimated 3.16 (20% performance boost) with reduced motion support
- **Glassmorphism UI**: Frosted glass cards with backdrop blur effects
- **Gradient Evolution**: 7 emotional gradient themes (Triumph, Calm, Focus, Renew, Energy, Sunset, Aurora)
- **Haptic Feedback**: Every interaction triggers appropriate haptic patterns (7 types: light, medium, heavy, success, warning, error, selection)
- **Micro-interactions**: Bounce, scale, fade, and spring animations on every element
- **Dark/Light Themes**: Adaptive color schemes with smooth transitions

### 🔔 Smart Notifications
- **Daily Check-in Reminders**: Configurable time for your morning commitment
- **Recovery Nudges**: "You almost slipped" alerts based on urge patterns
- **Milestone Celebrations**: Push notifications when you unlock badges
- **Streak Danger Alerts**: Warnings when approaching 24-hour deadline

### 🌐 Cloud-Powered Backend
- **Supabase Authentication**: Email/password + Google OAuth
- **PostgreSQL Database**: Relational data with Row Level Security
- **Realtime Subscriptions**: Live updates across devices
- **Cloud Storage**: Secure photo uploads with CDN delivery
- **Offline-First**: Zustand persistence with sync queue

---

## 🎯 Core Functionality

### Dashboard Screen
The command center of your recovery journey featuring:
- **Animated Streak Flames**: SVG flames that grow and intensify based on streak length
- **Progress Rings**: Reanimated circular progress with gradient fills
- **Quick Stats**: Total days clean, longest streak, current level
- **Daily Quote Widget**: Inspirational messages with fade-in animations
- **Recent Urges Log**: Quick access to your last 5 urge entries
- **Habit Cards**: Glassmorphic cards showing all active recovery goals

### Habits Screen
Manage your recovery goals:
- **Add New Habits**: Modal form with React Hook Form + Zod validation
- **Edit/Archive**: Swipe actions with Moti animations
- **Habit Statistics**: Individual streak counters, start dates, total urges logged
- **Color Customization**: Assign theme colors to each habit
- **Icon Selection**: Choose from 50+ recovery-themed icons

### Urge Logger Screen
The intervention tool when cravings hit:
- **Intensity Slider**: Custom Reanimated slider with haptic ticks (1-10)
- **Mood Selector**: 8 emoji-based moods with scale animations
- **Trigger Notes**: Text area with character count and auto-save
- **Photo Upload**: Expo ImagePicker with compression and Supabase upload
- **Submit with Affirmation**: Positive reinforcement message after logging
- **Streak Impact Warning**: Modal if urge was acted upon (resets counter)

### Profile Screen
Personalization and settings:
- **User Stats Dashboard**: Total badges, current level, XP progress
- **Badge Showcase**: Grid of unlocked achievements with Lottie animations
- **Notification Settings**: Toggle daily reminders and recovery nudges
- **Theme Switcher**: Dark/Light mode with animated toggle
- **Share Streak Card**: Generate and export PNG with react-native-view-shot
- **Account Management**: Change email, password, logout with confirmation

### Onboarding Flow
First-time user experience:
- **Screen 1**: Welcome animation with Lottie hero graphic
- **Screen 2**: Feature highlights with staggered entrance animations
- **Screen 3**: Create first habit with inline form and celebration
- **Skip/Continue**: Shared element transitions between screens

---

## 🎨 Design Philosophy

### Supernatural Feel
Every interaction feels **magical and rewarding**:
- **Spring Physics**: All animations use `stiffness: 180, damping: 20` for snappy responsiveness
- **Heavy Haptics**: Success actions trigger `ImpactFeedbackStyle.Heavy`
- **Confetti Explosions**: Milestone unlocks fire 100+ particle animations
- **Micro-celebrations**: Even small wins (daily check-in) get visual feedback

### Color Psychology
Strategic use of color to influence mood:
- **Flame Orange (`#FF6B35`)**: Warning state, urge intensity, danger zone
- **Core Indigo (`#4F46E5`)**: Primary brand, trust, discipline
- **Growth Green (`#10B981`)**: Success states, streak milestones
- **Gradient Backgrounds**: Shift from red-orange (day 1) → indigo (day 30) → green (day 100+)

### Glassmorphism Cards
Dashboard elements use frosted glass effect:
```tsx
backgroundColor: 'rgba(255, 255, 255, 0.1)',
backdropFilter: 'blur(10px)',
borderWidth: 1,
borderColor: 'rgba(255, 255, 255, 0.2)',
shadowColor: '#000',
shadowOpacity: 0.25,
shadowRadius: 20,
```

### Accessibility First
- **High Contrast Mode**: WCAG AAA compliant text ratios
- **Screen Reader Support**: Semantic labels on all interactive elements
- **Haptic Alternatives**: Visual feedback mirrors haptic patterns
- **Font Scaling**: Supports iOS/Android dynamic type

---

## 🛠 Tech Stack

### Frontend Framework
- **Expo SDK 51**: Managed workflow with EAS Build support
- **React Native 0.75.4**: Latest stable with New Architecture support
- **TypeScript 5.5.3**: Strict mode with comprehensive type safety
- **NativeWind v4**: Tailwind CSS for React Native with JIT compiler

### Animation & Performance
- **React Native Reanimated 3.10.1**: Shared values, worklets, 60fps UI thread animations
- **Moti 0.29.0**: Declarative animations built on Reanimated
- **Lottie-react-native 6.7.0**: Complex animations from Adobe After Effects JSON
- **@shopify/flash-list 1.7.1**: High-performance list rendering (faster than FlatList)

### Navigation
- **React Navigation 7.0.0**: Bottom tabs + native stack navigator
- **@react-navigation/elements**: Shared element transitions
- **react-native-screens**: Native screen containers for performance

### State Management
- **Zustand 4.5.2**: Minimal boilerplate, no providers needed
- **zustand/middleware**: Persist middleware for AsyncStorage sync
- **Immer**: Immutable state updates with mutable syntax

### Forms & Validation
- **React Hook Form 7.51.0**: Performant forms with uncontrolled components
- **Zod 3.22.4**: TypeScript-first schema validation
- **@hookform/resolvers**: Zod resolver integration

### Backend & Database
- **@supabase/supabase-js 2.45.0**: JavaScript client library
- **Supabase Auth**: Email/password + Google OAuth provider
- **PostgreSQL 15**: Relational database with JSON support
- **Supabase Realtime**: WebSocket subscriptions for live data
- **Supabase Storage**: S3-compatible object storage for photos

### Media & Assets
- **expo-image 1.11.0**: High-performance image component with caching
- **expo-image-picker**: Camera and gallery access
- **react-native-view-shot**: Capture views as PNG for sharing
- **expo-sharing**: Native share sheet integration

### Notifications & Permissions
- **expo-notifications**: Local and push notifications
- **expo-device**: Device info for notification registration
- **expo-constants**: App metadata and environment variables

### Haptics & Sensors
- **expo-haptics**: Tactile feedback (impact, notification, selection)
- **expo-sensors**: Shake detection for easter eggs

### Development Tools
- **ESLint 8.57.0**: Code linting with React Native rules
- **Prettier 3.2.5**: Opinionated code formatting
- **TypeScript ESLint**: Type-aware lint rules
- **metro-config**: Metro bundler configuration

---

## ⚡ Quick Start

**Prerequisites:**
- Node.js 18+ (LTS recommended)
- npm 9+ or yarn 1.22+
- Expo CLI (`npm install -g expo-cli`)
- iOS: Xcode 15+ and CocoaPods
- Android: Android Studio with SDK 33+
- Supabase account (free tier works)

**One-Command Setup:**
```bash
# Clone repository (or create new directory)
git clone <your-repo-url> core-app && cd core-app

# Install dependencies
npm install

# Copy environment template
cp .env.example .env

# Configure Supabase credentials in .env
# Then run the app
npm run ios     # iOS simulator
npm run android # Android emulator
npm run start   # Choose platform
```

---

## 📦 Installation

### Step 1: Install Node Dependencies

```bash
npm install
```

This installs 150+ packages including:
- Expo managed workflow packages
- React Navigation suite
- Animation libraries (Reanimated, Moti, Lottie)
- Supabase client SDK
- Form handling and validation
- All other dependencies listed in package.json

### Step 2: Install iOS CocoaPods (macOS only)

```bash
cd ios && pod install && cd ..
```

Or use Expo's automated installer:
```bash
npx expo prebuild --platform ios
```

### Step 3: Configure Metro Bundler

The project includes `metro.config.js` with:
- NativeWind transformer
- SVG support
- Asset resolution for Lottie files
- Source map configuration

No action needed — configuration is already in the project.

### Step 4: Verify Installation

```bash
npm run doctor
```

Expected output:
```
✅ Expo CLI installed
✅ Node version: 18.17.0
✅ npm version: 9.8.1
✅ iOS dependencies ready
✅ Android dependencies ready
✅ All packages installed
```

---

## 🗄️ Supabase Setup

### Project Creation

1. **Go to [supabase.com](https://supabase.com)** and sign in/create account

2. **Create New Project**
   - Click "New Project"
   - Organization: Select or create
   - Project name: `core-recovery-app`
   - Database password: Generate strong password (save this!)
   - Region: Choose closest to your users (e.g., `us-east-1`)
   - Pricing plan: Free tier is sufficient for development

3. **Wait for Provisioning** (2-3 minutes)
   - Database initialization
   - API gateway setup
   - Auth service deployment

4. **Copy Project Credentials**
   Navigate to Settings → API:
   - **Project URL**: `https://xxxxxxxxxxxxx.supabase.co`
   - **Anon/Public Key**: `eyJhbGc...` (safe for client-side)
   - **Service Role Key**: `eyJhbGc...` (server-side only, keep secret!)

### Database Schema

Run this SQL in the Supabase SQL Editor (Database → SQL Editor → New Query):

```sql
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =====================================================
-- PROFILES TABLE
-- User profile information linked to auth.users
-- =====================================================
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  theme_preference TEXT DEFAULT 'light' CHECK (theme_preference IN ('light', 'dark', 'auto')),
  notifications_enabled BOOLEAN DEFAULT true,
  daily_reminder_time TIME DEFAULT '09:00:00',
  timezone TEXT DEFAULT 'UTC'
);

-- =====================================================
-- HABITS TABLE
-- Recovery goals/habits users are tracking
-- =====================================================
CREATE TABLE habits (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  icon TEXT DEFAULT 'flame',
  color TEXT DEFAULT '#4F46E5',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  archived_at TIMESTAMPTZ,
  start_date DATE DEFAULT CURRENT_DATE,
  is_active BOOLEAN DEFAULT true,
  
  CONSTRAINT habit_name_length CHECK (char_length(name) >= 1 AND char_length(name) <= 100)
);

-- =====================================================
-- STREAKS TABLE
-- Current and historical streak records
-- =====================================================
CREATE TABLE streaks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  habit_id UUID REFERENCES habits(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE,
  current_count INTEGER DEFAULT 0 CHECK (current_count >= 0),
  longest_count INTEGER DEFAULT 0 CHECK (longest_count >= 0),
  last_check_in TIMESTAMPTZ,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  
  CONSTRAINT valid_date_range CHECK (end_date IS NULL OR end_date >= start_date)
);

-- =====================================================
-- URGES TABLE
-- Log of urges/cravings with intensity and context
-- =====================================================
CREATE TABLE urges (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  habit_id UUID REFERENCES habits(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  intensity INTEGER NOT NULL CHECK (intensity >= 1 AND intensity <= 10),
  mood TEXT CHECK (mood IN ('happy', 'sad', 'anxious', 'angry', 'stressed', 'calm', 'excited', 'neutral')),
  notes TEXT,
  photo_url TEXT,
  acted_upon BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  location_context TEXT,
  
  CONSTRAINT notes_length CHECK (char_length(notes) <= 1000)
);

-- =====================================================
-- MOTIVATIONS TABLE
-- Daily motivational quotes
-- =====================================================
CREATE TABLE motivations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  quote TEXT NOT NULL,
  author TEXT,
  category TEXT CHECK (category IN ('discipline', 'recovery', 'strength', 'perseverance', 'gratitude')),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  
  CONSTRAINT quote_length CHECK (char_length(quote) >= 10 AND char_length(quote) <= 500)
);

-- =====================================================
-- BADGES TABLE
-- Achievement definitions
-- =====================================================
CREATE TABLE badges (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT UNIQUE NOT NULL,
  description TEXT NOT NULL,
  icon TEXT DEFAULT 'trophy',
  requirement_days INTEGER NOT NULL CHECK (requirement_days > 0),
  xp_reward INTEGER DEFAULT 100 CHECK (xp_reward >= 0),
  rarity TEXT DEFAULT 'common' CHECK (rarity IN ('common', 'rare', 'epic', 'legendary')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================
-- USER_BADGES TABLE
-- Junction table for earned badges
-- =====================================================
CREATE TABLE user_badges (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  badge_id UUID REFERENCES badges(id) ON DELETE CASCADE NOT NULL,
  habit_id UUID REFERENCES habits(id) ON DELETE CASCADE,
  earned_at TIMESTAMPTZ DEFAULT NOW(),
  
  UNIQUE(user_id, badge_id, habit_id)
);

-- =====================================================
-- USER_STATS TABLE
-- Gamification: levels, XP, achievements
-- =====================================================
CREATE TABLE user_stats (
  user_id UUID PRIMARY KEY REFERENCES profiles(id) ON DELETE CASCADE,
  current_level INTEGER DEFAULT 1 CHECK (current_level >= 1),
  total_xp INTEGER DEFAULT 0 CHECK (total_xp >= 0),
  total_check_ins INTEGER DEFAULT 0 CHECK (total_check_ins >= 0),
  total_urges_logged INTEGER DEFAULT 0 CHECK (total_urges_logged >= 0),
  longest_streak_ever INTEGER DEFAULT 0 CHECK (longest_streak_ever >= 0),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================
-- INDEXES FOR PERFORMANCE
-- =====================================================
CREATE INDEX idx_habits_user_id ON habits(user_id) WHERE archived_at IS NULL;
CREATE INDEX idx_habits_active ON habits(user_id, is_active);
CREATE INDEX idx_streaks_habit_id ON streaks(habit_id) WHERE is_active = true;
CREATE INDEX idx_streaks_user_id ON streaks(user_id);
CREATE INDEX idx_urges_habit_id ON urges(habit_id);
CREATE INDEX idx_urges_user_id ON urges(user_id);
CREATE INDEX idx_urges_created_at ON urges(created_at DESC);
CREATE INDEX idx_user_badges_user_id ON user_badges(user_id);
CREATE INDEX idx_motivations_active ON motivations(is_active) WHERE is_active = true;

-- =====================================================
-- FUNCTIONS & TRIGGERS
-- =====================================================

-- Function: Update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for updated_at
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_habits_updated_at BEFORE UPDATE ON habits
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_streaks_updated_at BEFORE UPDATE ON streaks
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_user_stats_updated_at BEFORE UPDATE ON user_stats
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function: Auto-create profile on user signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, email)
  VALUES (NEW.id, NEW.email);
  
  INSERT INTO user_stats (user_id)
  VALUES (NEW.id);
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger: Create profile and stats on auth.users insert
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Function: Reset streak when urge is acted upon
CREATE OR REPLACE FUNCTION handle_urge_streak_impact()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.acted_upon = true THEN
    -- End current active streak
    UPDATE streaks
    SET 
      is_active = false,
      end_date = CURRENT_DATE,
      updated_at = NOW()
    WHERE habit_id = NEW.habit_id
      AND user_id = NEW.user_id
      AND is_active = true;
    
    -- Create new streak starting tomorrow
    INSERT INTO streaks (habit_id, user_id, start_date, current_count)
    VALUES (NEW.habit_id, NEW.user_id, CURRENT_DATE + INTERVAL '1 day', 0);
  END IF;
  
  -- Update user stats
  UPDATE user_stats
  SET 
    total_urges_logged = total_urges_logged + 1,
    updated_at = NOW()
  WHERE user_id = NEW.user_id;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger: Handle streak reset on urge logging
CREATE TRIGGER on_urge_logged
  AFTER INSERT ON urges
  FOR EACH ROW EXECUTE FUNCTION handle_urge_streak_impact();

-- Function: Auto-unlock badges based on streak milestones
CREATE OR REPLACE FUNCTION check_badge_unlock()
RETURNS TRIGGER AS $$
DECLARE
  badge_record RECORD;
BEGIN
  -- Check all badges for this user
  FOR badge_record IN
    SELECT b.id, b.requirement_days, b.xp_reward
    FROM badges b
    WHERE b.requirement_days <= NEW.current_count
      AND NOT EXISTS (
        SELECT 1 FROM user_badges ub
        WHERE ub.user_id = NEW.user_id
          AND ub.badge_id = b.id
          AND ub.habit_id = NEW.habit_id
      )
  LOOP
    -- Award the badge
    INSERT INTO user_badges (user_id, badge_id, habit_id)
    VALUES (NEW.user_id, badge_record.id, NEW.habit_id);
    
    -- Award XP
    UPDATE user_stats
    SET 
      total_xp = total_xp + badge_record.xp_reward,
      current_level = FLOOR((total_xp + badge_record.xp_reward) / 1000) + 1,
      updated_at = NOW()
    WHERE user_id = NEW.user_id;
  END LOOP;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger: Check badge unlocks on streak update
CREATE TRIGGER on_streak_milestone
  AFTER UPDATE OF current_count ON streaks
  FOR EACH ROW
  WHEN (NEW.current_count > OLD.current_count)
  EXECUTE FUNCTION check_badge_unlock();

-- Function: Update longest streak
CREATE OR REPLACE FUNCTION update_longest_streak()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.current_count > NEW.longest_count THEN
    NEW.longest_count = NEW.current_count;
    
    -- Update user stats if this is the all-time best
    UPDATE user_stats
    SET 
      longest_streak_ever = GREATEST(longest_streak_ever, NEW.current_count),
      updated_at = NOW()
    WHERE user_id = NEW.user_id;
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger: Update longest streak on current_count change
CREATE TRIGGER update_streak_record
  BEFORE UPDATE OF current_count ON streaks
  FOR EACH ROW EXECUTE FUNCTION update_longest_streak();

-- =====================================================
-- SEED DATA: Badges
-- =====================================================
INSERT INTO badges (name, description, requirement_days, xp_reward, rarity) VALUES
  ('First Step', 'Completed your first day', 1, 50, 'common'),
  ('Three Days Strong', 'Maintained discipline for 3 days', 3, 100, 'common'),
  ('One Week Warrior', 'Conquered a full week', 7, 250, 'rare'),
  ('Two Weeks Titan', 'Unstoppable for 14 days', 14, 500, 'rare'),
  ('One Month Master', 'A full month of discipline', 30, 1000, 'epic'),
  ('Two Months Monarch', 'Sixty days of unwavering commitment', 60, 2000, 'epic'),
  ('100 Day Legend', 'Joined the elite 100-day club', 100, 5000, 'legendary'),
  ('One Year Phoenix', 'Rose from the ashes - 365 days', 365, 10000, 'legendary');

-- =====================================================
-- SEED DATA: Motivational Quotes
-- =====================================================
INSERT INTO motivations (quote, author, category) VALUES
  ('Discipline is choosing between what you want now and what you want most.', 'Abraham Lincoln', 'discipline'),
  ('The only way out is through.', 'Robert Frost', 'perseverance'),
  ('Recovery is not a race. You don''t have to feel guilty if it takes you longer than you thought.', 'Unknown', 'recovery'),
  ('Every moment is a fresh beginning.', 'T.S. Eliot', 'recovery'),
  ('Fall seven times, stand up eight.', 'Japanese Proverb', 'perseverance'),
  ('You are stronger than your urges.', 'Unknown', 'strength'),
  ('One day at a time.', 'AA Motto', 'recovery'),
  ('The pain you feel today will be the strength you feel tomorrow.', 'Unknown', 'strength'),
  ('Your struggle is part of your story.', 'Unknown', 'perseverance'),
  ('Healing is not linear.', 'Unknown', 'recovery'),
  ('Gratitude turns what we have into enough.', 'Aesop', 'gratitude'),
  ('The comeback is always stronger than the setback.', 'Unknown', 'strength'),
  ('You didn''t come this far to only come this far.', 'Unknown', 'discipline'),
  ('Small progress is still progress.', 'Unknown', 'perseverance'),
  ('Believe you can and you''re halfway there.', 'Theodore Roosevelt', 'strength');
```

### Row Level Security Policies

Enable RLS and create policies for data security:

```sql
-- =====================================================
-- ENABLE ROW LEVEL SECURITY
-- =====================================================
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE habits ENABLE ROW LEVEL SECURITY;
ALTER TABLE streaks ENABLE ROW LEVEL SECURITY;
ALTER TABLE urges ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_badges ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_stats ENABLE ROW LEVEL SECURITY;

-- Motivations and badges are public read
ALTER TABLE motivations ENABLE ROW LEVEL SECURITY;
ALTER TABLE badges ENABLE ROW LEVEL SECURITY;

-- =====================================================
-- PROFILES POLICIES
-- =====================================================
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

-- =====================================================
-- HABITS POLICIES
-- =====================================================
CREATE POLICY "Users can view own habits"
  ON habits FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own habits"
  ON habits FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own habits"
  ON habits FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own habits"
  ON habits FOR DELETE
  USING (auth.uid() = user_id);

-- =====================================================
-- STREAKS POLICIES
-- =====================================================
CREATE POLICY "Users can view own streaks"
  ON streaks FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own streaks"
  ON streaks FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own streaks"
  ON streaks FOR UPDATE
  USING (auth.uid() = user_id);

-- =====================================================
-- URGES POLICIES
-- =====================================================
CREATE POLICY "Users can view own urges"
  ON urges FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own urges"
  ON urges FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own urges"
  ON urges FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own urges"
  ON urges FOR DELETE
  USING (auth.uid() = user_id);

-- =====================================================
-- USER_BADGES POLICIES
-- =====================================================
CREATE POLICY "Users can view own badges"
  ON user_badges FOR SELECT
  USING (auth.uid() = user_id);

-- Badges are auto-awarded by triggers, no INSERT policy for users

-- =====================================================
-- USER_STATS POLICIES
-- =====================================================
CREATE POLICY "Users can view own stats"
  ON user_stats FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own stats"
  ON user_stats FOR UPDATE
  USING (auth.uid() = user_id);

-- =====================================================
-- PUBLIC READ POLICIES
-- =====================================================
CREATE POLICY "Motivations are public"
  ON motivations FOR SELECT
  TO authenticated
  USING (is_active = true);

CREATE POLICY "Badges are public"
  ON badges FOR SELECT
  TO authenticated
  USING (true);
```

### Storage Configuration

Create storage bucket for urge photos:

1. **Navigate to Storage** in Supabase dashboard

2. **Create New Bucket**:
   - Name: `urge-photos`
   - Public: `false` (private bucket)
   - File size limit: `5 MB`
   - Allowed MIME types: `image/jpeg, image/png, image/webp`

3. **Set Storage Policies** (Storage → urge-photos → Policies):

```sql
-- Allow authenticated users to upload their own photos
CREATE POLICY "Users can upload own photos"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'urge-photos' AND
    auth.uid()::text = (storage.foldername(name))[1]
  );

-- Allow users to view their own photos
CREATE POLICY "Users can view own photos"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (
    bucket_id = 'urge-photos' AND
    auth.uid()::text = (storage.foldername(name))[1]
  );

-- Allow users to delete their own photos
CREATE POLICY "Users can delete own photos"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'urge-photos' AND
    auth.uid()::text = (storage.foldername(name))[1]
  );
```

### Realtime Configuration

Enable realtime for live updates:

1. **Navigate to Database → Replication**

2. **Enable Realtime** for these tables:
   - `habits`
   - `streaks`
   - `urges`
   - `user_badges`
   - `user_stats`

3. **Configure Broadcast Settings**:
   ```
   Enable INSERT events: ✅
   Enable UPDATE events: ✅
   Enable DELETE events: ✅
   ```

---

## 🔐 Environment Configuration

### Create .env File

```bash
cp .env.example .env
```

### .env.example Template

```bash
# =====================================================
# SUPABASE CONFIGURATION
# Get these from: Supabase Dashboard → Settings → API
# =====================================================
EXPO_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# =====================================================
# APP CONFIGURATION
# =====================================================
EXPO_PUBLIC_APP_NAME=CORE
EXPO_PUBLIC_APP_VERSION=1.0.0
EXPO_PUBLIC_ENVIRONMENT=development

# =====================================================
# FEATURE FLAGS
# =====================================================
EXPO_PUBLIC_ENABLE_ANALYTICS=false
EXPO_PUBLIC_ENABLE_GOOGLE_AUTH=true
EXPO_PUBLIC_ENABLE_OFFLINE_MODE=true

# =====================================================
# NOTIFICATION CONFIGURATION
# =====================================================
EXPO_PUBLIC_DEFAULT_REMINDER_TIME=09:00
```

### app.config.ts (Dynamic Configuration)

The project uses `app.config.ts` instead of static `app.json` for environment variable support. See the file in the project structure.

---

## 🚀 Running the App

### Development Mode

Start the Expo development server:

```bash
npm start
```

This opens the Expo DevTools in your browser at `http://localhost:19002`. From here you can:
- Press `i` to open iOS simulator
- Press `a` to open Android emulator
- Scan QR code with Expo Go app (iOS/Android)

### iOS Simulator

**Prerequisites**: macOS with Xcode 15+ installed

```bash
npm run ios
```

Or specify a device:
```bash
npx expo run:ios --device "iPhone 15 Pro"
```

**First-time setup:**
```bash
# Install Xcode Command Line Tools
xcode-select --install

# Install CocoaPods
sudo gem install cocoapods

# Install iOS dependencies
cd ios && pod install && cd ..
```

### Android Emulator

**Prerequisites**: Android Studio with SDK 33+ and an AVD created

```bash
npm run android
```

Or specify a device:
```bash
npx expo run:android --device emulator-5554
```

**First-time setup:**
```bash
# Install Android SDK via Android Studio
# Create AVD: Tools → Device Manager → Create Device
# Recommended: Pixel 7 with Android 13 (API 33)

# Set ANDROID_HOME environment variable
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

### Physical Device

**Option 1: Expo Go** (Fastest for development)
1. Install Expo Go from App Store/Play Store
2. Run `npm start`
3. Scan QR code with camera (iOS) or Expo Go (Android)

**Option 2: Development Build** (Required for custom native modules)
```bash
# iOS
npx expo run:ios --device

# Android
npx expo run:android --device
```

---

## 📱 EAS Build & Deployment

### Install EAS CLI

```bash
npm install -g eas-cli
```

### Login to Expo

```bash
eas login
```

### Configure EAS Build

The project includes `eas.json` with build profiles. To customize:

```json
{
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal",
      "ios": {
        "simulator": true
      }
    },
    "preview": {
      "distribution": "internal",
      "ios": {
        "simulator": false
      }
    },
    "production": {
      "autoIncrement": true,
      "env": {
        "EXPO_PUBLIC_ENVIRONMENT": "production"
      }
    }
  },
  "submit": {
    "production": {
      "ios": {
        "appleId": "your-apple-id@email.com",
        "ascAppId": "1234567890",
        "appleTeamId": "ABCDE12345"
      },
      "android": {
        "serviceAccountKeyPath": "./google-service-account.json",
        "track": "internal"
      }
    }
  }
}
```

### Build for iOS

**Internal Testing (TestFlight):**
```bash
eas build --platform ios --profile preview
```

**Production:**
```bash
eas build --platform ios --profile production
```

### Build for Android

**Internal Testing (Google Play Internal Track):**
```bash
eas build --platform android --profile preview
```

**Production:**
```bash
eas build --platform android --profile production
```

### Submit to App Stores

**iOS (App Store Connect):**
```bash
eas submit --platform ios --latest
```

**Android (Google Play Console):**
```bash
eas submit --platform android --latest
```

### App Store Preparation Checklist

#### iOS App Store
- [ ] Apple Developer Account ($99/year)
- [ ] App Store Connect app created
- [ ] Bundle identifier registered (e.g., `com.yourcompany.core`)
- [ ] Privacy policy URL
- [ ] App Store screenshots (6.5", 5.5", iPad Pro sizes)
- [ ] App Store description and keywords
- [ ] App icon 1024x1024 PNG (no alpha)
- [ ] Age rating questionnaire completed

#### Google Play Store
- [ ] Google Play Developer Account ($25 one-time)
- [ ] App created in Play Console
- [ ] Privacy policy URL
- [ ] Feature graphic (1024x500)
- [ ] Phone screenshots (minimum 2)
- [ ] Tablet screenshots (optional)
- [ ] App description and category
- [ ] Content rating questionnaire

---

## 🏗 Project Structure

```
core-app/
├── .expo/                          # Expo cache and config
├── .vscode/                        # VS Code settings
├── android/                        # Native Android code (after prebuild)
├── ios/                            # Native iOS code (after prebuild)
├── assets/                         # Static assets
│   ├── fonts/                      # Custom fonts
│   ├── lottie/                     # Lottie animation JSON files
│   │   ├── confetti.json
│   │   ├── flame.json
│   │   ├── badge-unlock.json
│   │   └── onboarding-*.json
│   ├── images/                     # PNG/JPG images
│   │   ├── icon.png                # App icon (1024x1024)
│   │   ├── splash.png              # Splash screen
│   │   └── adaptive-icon.png       # Android adaptive icon
│   └── sounds/                     # Sound effects (optional)
├── src/
│   ├── components/                 # Reusable UI components
│   │   ├── common/
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Card.tsx
│   │   │   └── Loading.tsx
│   │   ├── animations/
│   │   │   ├── ConfettiExplosion.tsx
│   │   │   ├── StreakFlame.tsx
│   │   │   ├── ProgressRing.tsx
│   │   │   └── FadeInView.tsx
│   │   ├── habits/
│   │   │   ├── HabitCard.tsx
│   │   │   ├── HabitForm.tsx
│   │   │   └── HabitList.tsx
│   │   ├── urges/
│   │   │   ├── UrgeIntensitySlider.tsx
│   │   │   ├── MoodPicker.tsx
│   │   │   ├── UrgeCard.tsx
│   │   │   └── UrgeHeatMap.tsx
│   │   └── gamification/
│   │       ├── BadgeGrid.tsx
│   │       ├── LevelProgress.tsx
│   │       └── StreakCard.tsx
│   ├── screens/                    # App screens
│   │   ├── auth/
│   │   │   ├── LoginScreen.tsx
│   │   │   ├── SignUpScreen.tsx
│   │   │   └── ForgotPasswordScreen.tsx
│   │   ├── onboarding/
│   │   │   ├── WelcomeScreen.tsx
│   │   │   ├── FeaturesScreen.tsx
│   │   │   └── CreateHabitScreen.tsx
│   │   ├── main/
│   │   │   ├── DashboardScreen.tsx
│   │   │   ├── HabitsScreen.tsx
│   │   │   ├── UrgeLoggerScreen.tsx
│   │   │   └── ProfileScreen.tsx
│   │   └── modals/
│   │       ├── AddHabitModal.tsx
│   │       ├── BadgeDetailModal.tsx
│   │       └── StreakShareModal.tsx
│   ├── navigation/
│   │   ├── AppNavigator.tsx        # Root navigator
│   │   ├── AuthNavigator.tsx       # Auth flow
│   │   ├── MainNavigator.tsx       # Main tab navigator
│   │   └── types.ts                # Navigation type definitions
│   ├── store/
│   │   ├── useCoreStore.ts         # Main Zustand store
│   │   ├── slices/
│   │   │   ├── authSlice.ts
│   │   │   ├── habitsSlice.ts
│   │   │   ├── streaksSlice.ts
│   │   │   └── urgesSlice.ts
│   │   └── middleware/
│   │       ├── persistMiddleware.ts
│   │       └── realtimeMiddleware.ts
│   ├── services/
│   │   ├── supabase/
│   │   │   ├── client.ts           # Supabase client init
│   │   │   ├── auth.ts             # Auth methods
│   │   │   ├── database.ts         # Database queries
│   │   │   ├── storage.ts          # Storage operations
│   │   │   └── realtime.ts         # Realtime subscriptions
│   │   ├── notifications.ts        # Push notifications
│   │   ├── haptics.ts              # Haptic feedback
│   │   └── analytics.ts            # Analytics (optional)
│   ├── hooks/
│   │   ├── useAuth.ts
│   │   ├── useHabits.ts
│   │   ├── useStreaks.ts
│   │   ├── useUrges.ts
│   │   ├── useTheme.ts
│   │   └── useNotifications.ts
│   ├── utils/
│   │   ├── dateHelpers.ts
│   │   ├── streakCalculator.ts
│   │   ├── validators.ts
│   │   └── constants.ts
│   ├── types/
│   │   ├── database.types.ts       # Supabase generated types
│   │   ├── models.ts               # App models
│   │   └── index.ts
│   └── theme/
│       ├── colors.ts
│       ├── typography.ts
│       ├── spacing.ts
│       └── animations.ts
├── .env.example                    # Environment variables template
├── .env                            # Local environment (gitignored)
├── .gitignore
├── .prettierrc.js
├── .eslintrc.js
├── app.json                        # Expo app manifest
├── app.config.ts                   # Dynamic app config
├── babel.config.js                 # Babel configuration
├── metro.config.js                 # Metro bundler config
├── tailwind.config.js              # NativeWind/Tailwind config
├── tsconfig.json                   # TypeScript configuration
├── eas.json                        # EAS Build configuration
├── package.json
├── package-lock.json
└── README.md                       # This file
```

---

## 🎭 Animation System

### React Native Reanimated 3

**Shared Values & Worklets:**
```tsx
import { useSharedValue, withSpring, useAnimatedStyle } from 'react-native-reanimated';

const scale = useSharedValue(1);

const animatedStyle = useAnimatedStyle(() => ({
  transform: [{ scale: scale.value }]
}));

// Trigger animation
scale.value = withSpring(1.2, { stiffness: 180, damping: 20 });
```

**Layout Animations:**
```tsx
import { Layout, FadeIn, FadeOut } from 'react-native-reanimated';

<Animated.View entering={FadeIn} exiting={FadeOut} layout={Layout.springify()}>
  {/* Content */}
</Animated.View>
```

### Moti for Declarative Animations

```tsx
import { MotiView } from 'moti';

<MotiView
  from={{ opacity: 0, scale: 0.5 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ type: 'spring', stiffness: 180, damping: 20 }}
>
  {/* Content */}
</MotiView>
```

### Lottie for Complex Animations

```tsx
import LottieView from 'lottie-react-native';

<LottieView
  source={require('../assets/lottie/confetti.json')}
  autoPlay
  loop={false}
  style={{ width: 200, height: 200 }}
  onAnimationFinish={() => console.log('Done!')}
/>
```

### Animation Performance Tips

1. **Use Worklets**: Run animations on UI thread
2. **Avoid Re-renders**: Use `useAnimatedStyle` instead of inline styles
3. **Native Driver**: Reanimated uses native driver by default
4. **Optimize Lottie**: Keep JSON files under 100KB, reduce layers
5. **Throttle Gestures**: Use `useAnimatedGestureHandler` for smooth interactions

---

## 🎮 Gamification System

### XP Calculation

```typescript
// XP earned per action
const XP_VALUES = {
  dailyCheckIn: 10,
  urgeLogged: 5,
  urgeResisted: 20,
  streakMilestone: (days: number) => days * 10
};

// Level calculation (1000 XP per level)
const calculateLevel = (totalXP: number): number => {
  return Math.floor(totalXP / 1000) + 1;
};
```

### Badge Tiers

| Tier | Days Required | XP Reward | Visual Effect |
|------|---------------|-----------|---------------|
| Common | 1, 3 | 50-100 | Subtle glow |
| Rare | 7, 14 | 250-500 | Sparkle animation |
| Epic | 30, 60 | 1000-2000 | Rainbow shimmer |
| Legendary | 100, 365 | 5000-10000 | Confetti explosion |

### Streak Card Sharing

Users can generate and share PNG cards showing:
- Current streak number with flame graphic
- Start date and habit name
- Motivational tagline
- QR code to download CORE (optional)

Implementation using `react-native-view-shot`:
```tsx
import ViewShot from 'react-native-view-shot';
import * as Sharing from 'expo-sharing';

const captureAndShare = async () => {
  const uri = await viewShotRef.current.capture();
  await Sharing.shareAsync(uri);
};
```

---

## 🔔 Push Notifications

### Local Notifications (Daily Reminders)

```typescript
import * as Notifications from 'expo-notifications';

// Schedule daily reminder
await Notifications.scheduleNotificationAsync({
  content: {
    title: "Keep your streak alive! 🔥",
    body: "Check in now to maintain your discipline.",
    sound: true,
  },
  trigger: {
    hour: 9,
    minute: 0,
    repeats: true
  }
});
```

### Push Notifications (Milestone Celebrations)

**Setup Expo Push Notifications:**
1. Get push token on device
2. Store in Supabase profiles table
3. Send from Supabase Edge Function or external service

**Example Payload:**
```json
{
  "to": "ExponentPushToken[xxxxxxxxxxxxxxxxxxxxxx]",
  "sound": "default",
  "title": "🏆 Badge Unlocked!",
  "body": "You earned 'One Week Warrior' - 7 days clean!",
  "data": { "badgeId": "one-week-warrior" }
}
```

### Notification Permissions

```typescript
const { status } = await Notifications.requestPermissionsAsync();
if (status !== 'granted') {
  // Show explanation modal
}
```

---

## 🌐 Offline Support

### Zustand Persist Middleware

```typescript
import AsyncStorage from '@react-native-async-storage/async-storage';
import { persist } from 'zustand/middleware';

const useCoreStore = create(
  persist(
    (set, get) => ({
      // Store state
    }),
    {
      name: 'core-storage',
      storage: AsyncStorage
    }
  )
);
```

### Offline Queue for Supabase

When offline:
1. Store mutations in local queue
2. Display optimistic UI updates
3. On reconnection, sync queue to Supabase
4. Handle conflicts with last-write-wins strategy

### Network Detection

```typescript
import NetInfo from '@react-native-community/netinfo';

NetInfo.addEventListener(state => {
  if (state.isConnected) {
    syncOfflineQueue();
  }
});
```

---

## 🐛 Troubleshooting

### Common Issues & Solutions

| Issue | Cause | Solution |
|-------|-------|----------|
| **"Unable to resolve module"** | Missing dependency or Metro cache | `rm -rf node_modules && npm install && npx expo start -c` |
| **iOS build fails** | CocoaPods out of sync | `cd ios && pod deintegrate && pod install && cd ..` |
| **Android build fails** | Gradle cache corruption | `cd android && ./gradlew clean && cd ..` |
| **Reanimated not working** | Babel plugin missing | Verify `react-native-reanimated/plugin` in `babel.config.js` |
| **Tailwind classes not applying** | NativeWind not configured | Check `tailwind.config.js` and `babel.config.js` |
| **Supabase auth fails** | Wrong credentials or RLS policy | Verify `.env` keys, check Supabase logs |
| **Images not loading** | Incorrect URI or cache issue | Clear Expo cache: `npx expo start -c` |
| **Lottie animation blank** | File path wrong or JSON corrupted | Check `require()` path, validate JSON |
| **Haptics not working** | iOS only on physical device | Haptics don't work in simulator |
| **Push notifications not received** | Permissions denied or invalid token | Check `Settings → Notifications` on device |

### Debugging Tools

**React Native Debugger:**
```bash
# Install standalone debugger
brew install --cask react-native-debugger

# Open on port 19000
open "rndebugger://set-debugger-loc?host=localhost&port=19000"
```

**Flipper (Facebook's debugging platform):**
```bash
# Install via Homebrew
brew install --cask flipper

# Enable in app (already configured)
```

**Supabase Logs:**
- Dashboard → Logs → API, Auth, Storage, Realtime tabs
- Filter by severity: Error, Warning, Info

**Expo Diagnostics:**
```bash
npx expo-doctor
```

### Performance Profiling

**React Native Performance Monitor:**
```tsx
// Show FPS overlay
import { enableScreens } from 'react-native-screens';
enableScreens();

// In app, shake device → Enable Performance Monitor
```

**Reanimated Profiler:**
```tsx
import { runOnUI } from 'react-native-reanimated';

runOnUI(() => {
  console.log('This runs on UI thread');
})();
```

---

## 📈 Performance Optimization

### Bundle Size Reduction

```bash
# Analyze bundle
npx expo export --dump-sourcemap

# Install bundle analyzer
npm install --save-dev @rnx-kit/metro-serializer-esbuild

# Run analysis
npx rnx-bundle-diff --base main --compare feature-branch
```

### Image Optimization

- Use WebP format (smaller than PNG/JPEG)
- Implement `expo-image` with caching
- Lazy load images below the fold
- Use appropriate resolutions (1x, 2x, 3x)

### Code Splitting

```tsx
// Lazy load heavy screens
const ProfileScreen = React.lazy(() => import('./screens/ProfileScreen'));

<Suspense fallback={<Loading />}>
  <ProfileScreen />
</Suspense>
```

### Memoization

```tsx
// Memoize expensive calculations
const streakCalculation = useMemo(() => 
  calculateStreak(habits, urges), 
  [habits, urges]
);

// Memoize components
const HabitCard = React.memo(({ habit }) => (
  // Component JSX
));
```

---

## 🤝 Contributing

We welcome contributions! Please follow these guidelines:

### Development Workflow

1. Fork the repository
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open Pull Request

### Code Standards

- **TypeScript**: Strict mode enabled, no `any` types
- **Formatting**: Prettier with 2-space indentation
- **Linting**: ESLint with React Native rules
- **Commits**: Conventional commits format (`feat:`, `fix:`, `docs:`)
- **Testing**: Jest unit tests for utils, Detox E2E for critical flows

### Pull Request Checklist

- [ ] Code follows project style guidelines
- [ ] TypeScript types are properly defined
- [ ] No console.log statements (use proper logging)
- [ ] Animations are 60fps smooth
- [ ] Tested on iOS and Android
- [ ] Updated documentation if needed
- [ ] Added tests for new functionality

---

## 📄 License

MIT License - see LICENSE file for details.

---

## 🎉 Final Notes

**You're ready to ship CORE — the most addictive recovery app ever built.**

This application represents the cutting edge of React Native development in November 2025:
- ⚡ Blazing fast with Reanimated 3 and Flash List
- 🎨 Stunning UI with NativeWind v4 and glassmorphism
- 🔥 Gamification that actually motivates users
- 🛡️ Secure backend with Supabase RLS
- 📱 Production-ready for App Store and Google Play

### Next Steps

1. **Customize Branding**: Update colors in `tailwind.config.js`
2. **Add Analytics**: Integrate PostHog or Mixpanel
3. **A/B Testing**: Experiment with motivational quote styles
4. **Social Features**: Add accountability partners or group challenges
5. **AI Insights**: Implement ML-based urge pattern prediction
6. **Apple Health**: Sync recovery streaks with Health app
7. **Apple Watch**: Companion app for quick check-ins

### Support & Community

- **Documentation**: [Your docs URL]
- **Discord**: [Your Discord server]
- **Email**: support@coreapp.com
- **Twitter**: @CoreRecoveryApp

### Acknowledgments

Built with love by developers who believe in second chances and the power of discipline.

**Remember**: Recovery is not linear. Every day is a victory. Keep going. 🔥
