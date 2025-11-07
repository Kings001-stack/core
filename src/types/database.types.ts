export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string | null
          avatar_url: string | null
          created_at: string
          updated_at: string
          theme_preference: 'light' | 'dark' | 'auto'
          notifications_enabled: boolean
          daily_reminder_time: string
          timezone: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
          theme_preference?: 'light' | 'dark' | 'auto'
          notifications_enabled?: boolean
          daily_reminder_time?: string
          timezone?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
          theme_preference?: 'light' | 'dark' | 'auto'
          notifications_enabled?: boolean
          daily_reminder_time?: string
          timezone?: string
        }
      }
      habits: {
        Row: {
          id: string
          user_id: string
          name: string
          description: string | null
          icon: string
          color: string
          created_at: string
          updated_at: string
          archived_at: string | null
          start_date: string
          is_active: boolean
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          description?: string | null
          icon?: string
          color?: string
          created_at?: string
          updated_at?: string
          archived_at?: string | null
          start_date?: string
          is_active?: boolean
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          description?: string | null
          icon?: string
          color?: string
          created_at?: string
          updated_at?: string
          archived_at?: string | null
          start_date?: string
          is_active?: boolean
        }
      }
      streaks: {
        Row: {
          id: string
          habit_id: string
          user_id: string
          start_date: string
          end_date: string | null
          current_count: number
          longest_count: number
          last_check_in: string | null
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          habit_id: string
          user_id: string
          start_date: string
          end_date?: string | null
          current_count?: number
          longest_count?: number
          last_check_in?: string | null
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          habit_id?: string
          user_id?: string
          start_date?: string
          end_date?: string | null
          current_count?: number
          longest_count?: number
          last_check_in?: string | null
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      urges: {
        Row: {
          id: string
          habit_id: string
          user_id: string
          intensity: number
          mood: 'happy' | 'sad' | 'anxious' | 'angry' | 'stressed' | 'calm' | 'excited' | 'neutral' | null
          notes: string | null
          photo_url: string | null
          acted_upon: boolean
          created_at: string
          location_context: string | null
        }
        Insert: {
          id?: string
          habit_id: string
          user_id: string
          intensity: number
          mood?: 'happy' | 'sad' | 'anxious' | 'angry' | 'stressed' | 'calm' | 'excited' | 'neutral' | null
          notes?: string | null
          photo_url?: string | null
          acted_upon?: boolean
          created_at?: string
          location_context?: string | null
        }
        Update: {
          id?: string
          habit_id?: string
          user_id?: string
          intensity?: number
          mood?: 'happy' | 'sad' | 'anxious' | 'angry' | 'stressed' | 'calm' | 'excited' | 'neutral' | null
          notes?: string | null
          photo_url?: string | null
          acted_upon?: boolean
          created_at?: string
          location_context?: string | null
        }
      }
      motivations: {
        Row: {
          id: string
          quote: string
          author: string | null
          category: 'discipline' | 'recovery' | 'strength' | 'perseverance' | 'gratitude' | null
          is_active: boolean
          created_at: string
        }
        Insert: {
          id?: string
          quote: string
          author?: string | null
          category?: 'discipline' | 'recovery' | 'strength' | 'perseverance' | 'gratitude' | null
          is_active?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          quote?: string
          author?: string | null
          category?: 'discipline' | 'recovery' | 'strength' | 'perseverance' | 'gratitude' | null
          is_active?: boolean
          created_at?: string
        }
      }
      badges: {
        Row: {
          id: string
          name: string
          description: string
          icon: string
          requirement_days: number
          xp_reward: number
          rarity: 'common' | 'rare' | 'epic' | 'legendary'
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          description: string
          icon?: string
          requirement_days: number
          xp_reward?: number
          rarity?: 'common' | 'rare' | 'epic' | 'legendary'
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          description?: string
          icon?: string
          requirement_days?: number
          xp_reward?: number
          rarity?: 'common' | 'rare' | 'epic' | 'legendary'
          created_at?: string
        }
      }
      user_badges: {
        Row: {
          id: string
          user_id: string
          badge_id: string
          habit_id: string | null
          earned_at: string
        }
        Insert: {
          id?: string
          user_id: string
          badge_id: string
          habit_id?: string | null
          earned_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          badge_id?: string
          habit_id?: string | null
          earned_at?: string
        }
      }
      user_stats: {
        Row: {
          user_id: string
          current_level: number
          total_xp: number
          total_check_ins: number
          total_urges_logged: number
          longest_streak_ever: number
          created_at: string
          updated_at: string
        }
        Insert: {
          user_id: string
          current_level?: number
          total_xp?: number
          total_check_ins?: number
          total_urges_logged?: number
          longest_streak_ever?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          user_id?: string
          current_level?: number
          total_xp?: number
          total_check_ins?: number
          total_urges_logged?: number
          longest_streak_ever?: number
          created_at?: string
          updated_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}
