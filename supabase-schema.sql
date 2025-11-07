-- =====================================================
-- CORE RECOVERY APP - SUPABASE DATABASE SCHEMA
-- Run this in Supabase SQL Editor after creating project
-- =====================================================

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
-- ENABLE ROW LEVEL SECURITY
-- =====================================================
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE habits ENABLE ROW LEVEL SECURITY;
ALTER TABLE streaks ENABLE ROW LEVEL SECURITY;
ALTER TABLE urges ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_badges ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_stats ENABLE ROW LEVEL SECURITY;
ALTER TABLE motivations ENABLE ROW LEVEL SECURITY;
ALTER TABLE badges ENABLE ROW LEVEL SECURITY;

-- =====================================================
-- ROW LEVEL SECURITY POLICIES
-- =====================================================

-- PROFILES POLICIES
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

-- HABITS POLICIES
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

-- STREAKS POLICIES
CREATE POLICY "Users can view own streaks"
  ON streaks FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own streaks"
  ON streaks FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own streaks"
  ON streaks FOR UPDATE
  USING (auth.uid() = user_id);

-- URGES POLICIES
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

-- USER_BADGES POLICIES
CREATE POLICY "Users can view own badges"
  ON user_badges FOR SELECT
  USING (auth.uid() = user_id);

-- USER_STATS POLICIES
CREATE POLICY "Users can view own stats"
  ON user_stats FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own stats"
  ON user_stats FOR UPDATE
  USING (auth.uid() = user_id);

-- PUBLIC READ POLICIES
CREATE POLICY "Motivations are public"
  ON motivations FOR SELECT
  TO authenticated
  USING (is_active = true);

CREATE POLICY "Badges are public"
  ON badges FOR SELECT
  TO authenticated
  USING (true);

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

-- =====================================================
-- STORAGE BUCKET POLICIES (Run in Storage SQL Editor)
-- After creating 'urge-photos' bucket with these settings:
-- - Public: false
-- - File size limit: 5MB
-- - Allowed MIME types: image/jpeg, image/png, image/webp
-- =====================================================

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
