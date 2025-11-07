import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { supabase } from '@/services/supabase/client';
import type { Habit, Streak, Urge, UserStats, Profile, Badge, UserBadge, Motivation } from '@/types/models';

interface CoreState {
  profile: Profile | null;
  habits: Habit[];
  streaks: Streak[];
  urges: Urge[];
  userStats: UserStats | null;
  badges: Badge[];
  userBadges: UserBadge[];
  dailyQuote: Motivation | null;
  isLoading: boolean;
  error: string | null;

  setProfile: (profile: Profile | null) => void;
  setHabits: (habits: Habit[]) => void;
  setStreaks: (streaks: Streak[]) => void;
  setUrges: (urges: Urge[]) => void;
  setUserStats: (stats: UserStats | null) => void;
  setBadges: (badges: Badge[]) => void;
  setUserBadges: (userBadges: UserBadge[]) => void;
  setDailyQuote: (quote: Motivation | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;

  addHabit: (habit: Habit) => void;
  updateHabit: (id: string, updates: Partial<Habit>) => void;
  deleteHabit: (id: string) => void;
  addUrge: (urge: Urge) => void;
  updateStreak: (id: string, updates: Partial<Streak>) => void;
  addUserBadge: (userBadge: UserBadge) => void;

  fetchUserData: (userId: string) => Promise<void>;
  checkInHabit: (habitId: string, userId: string) => Promise<void>;
  fetchDailyQuote: () => Promise<void>;
  
  reset: () => void;
}

const initialState = {
  profile: null,
  habits: [],
  streaks: [],
  urges: [],
  userStats: null,
  badges: [],
  userBadges: [],
  dailyQuote: null,
  isLoading: false,
  error: null,
};

export const useCoreStore = create<CoreState>()(
  persist(
    immer((set, get) => ({
      ...initialState,

      setProfile: (profile) => set({ profile }),
      setHabits: (habits) => set({ habits }),
      setStreaks: (streaks) => set({ streaks }),
      setUrges: (urges) => set({ urges }),
      setUserStats: (userStats) => set({ userStats }),
      setBadges: (badges) => set({ badges }),
      setUserBadges: (userBadges) => set({ userBadges }),
      setDailyQuote: (dailyQuote) => set({ dailyQuote }),
      setLoading: (isLoading) => set({ isLoading }),
      setError: (error) => set({ error }),

      addHabit: (habit) =>
        set((state) => {
          state.habits.push(habit);
        }),

      updateHabit: (id, updates) =>
        set((state) => {
          const index = state.habits.findIndex((h) => h.id === id);
          if (index !== -1) {
            state.habits[index] = { ...state.habits[index], ...updates };
          }
        }),

      deleteHabit: (id) =>
        set((state) => {
          state.habits = state.habits.filter((h) => h.id !== id);
        }),

      addUrge: (urge) =>
        set((state) => {
          state.urges.unshift(urge);
        }),

      updateStreak: (id, updates) =>
        set((state) => {
          const index = state.streaks.findIndex((s) => s.id === id);
          if (index !== -1) {
            state.streaks[index] = { ...state.streaks[index], ...updates };
          }
        }),

      addUserBadge: (userBadge) =>
        set((state) => {
          state.userBadges.push(userBadge);
        }),

      fetchUserData: async (userId: string) => {
        try {
          set({ isLoading: true, error: null });

          const [
            { data: profile },
            { data: habits },
            { data: streaks },
            { data: urges },
            { data: userStats },
            { data: badges },
            { data: userBadges },
          ] = await Promise.all([
            supabase.from('profiles').select('*').eq('id', userId).single(),
            supabase.from('habits').select('*').eq('user_id', userId).eq('is_active', true).order('created_at', { ascending: false }),
            supabase.from('streaks').select('*').eq('user_id', userId).eq('is_active', true),
            supabase.from('urges').select('*').eq('user_id', userId).order('created_at', { ascending: false }).limit(50),
            supabase.from('user_stats').select('*').eq('user_id', userId).single(),
            supabase.from('badges').select('*').order('requirement_days'),
            supabase.from('user_badges').select('*').eq('user_id', userId),
          ]);

          set({
            profile: profile || null,
            habits: habits || [],
            streaks: streaks || [],
            urges: urges || [],
            userStats: userStats || null,
            badges: badges || [],
            userBadges: userBadges || [],
            isLoading: false,
          });
        } catch (error) {
          set({ error: (error as Error).message, isLoading: false });
        }
      },

      checkInHabit: async (habitId: string, userId: string) => {
        try {
          const { data: streak } = await supabase
            .from('streaks')
            .select('*')
            .eq('habit_id', habitId)
            .eq('user_id', userId)
            .eq('is_active', true)
            .single();

          if (streak) {
            const newCount = streak.current_count + 1;
            await supabase
              .from('streaks')
              .update({
                current_count: newCount,
                last_check_in: new Date().toISOString(),
              })
              .eq('id', streak.id);

            get().updateStreak(streak.id, {
              current_count: newCount,
              last_check_in: new Date().toISOString(),
            });

            await supabase
              .from('user_stats')
              .update({
                total_check_ins: (get().userStats?.total_check_ins || 0) + 1,
                total_xp: (get().userStats?.total_xp || 0) + 10,
              })
              .eq('user_id', userId);
          }
        } catch (error) {
          console.error('Check-in failed:', error);
          set({ error: (error as Error).message });
        }
      },

      fetchDailyQuote: async () => {
        try {
          const { data } = await supabase
            .from('motivations')
            .select('*')
            .eq('is_active', true)
            .order('created_at', { ascending: false });

          if (data && data.length > 0) {
            const randomQuote = data[Math.floor(Math.random() * data.length)];
            set({ dailyQuote: randomQuote });
          }
        } catch (error) {
          console.error('Failed to fetch quote:', error);
        }
      },

      reset: () => set(initialState),
    })),
    {
      name: 'core-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        profile: state.profile,
        habits: state.habits,
        streaks: state.streaks,
        userStats: state.userStats,
        dailyQuote: state.dailyQuote,
      }),
    }
  )
);
