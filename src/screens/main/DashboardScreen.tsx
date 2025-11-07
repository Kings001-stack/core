import React, { useEffect } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCoreStore } from '@/store/useCoreStore';
import { StreakFlame } from '@/components/animations/StreakFlame';
import { ProgressRing } from '@/components/animations/ProgressRing';
import { calculateXPProgress } from '@/utils/streakCalculator';
import { getRelativeTime } from '@/utils/dateHelpers';

export default function DashboardScreen() {
  const { habits, streaks, userStats, dailyQuote, fetchDailyQuote } = useCoreStore();

  useEffect(() => {
    fetchDailyQuote();
  }, []);

  const xpProgress = userStats ? calculateXPProgress(userStats.total_xp) : { current: 0, needed: 1000, percentage: 0 };
  const totalActiveStreaks = streaks.filter(s => s.is_active && s.current_count > 0).length;
  const longestCurrentStreak = Math.max(...streaks.map(s => s.current_count), 0);

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-core-neutral-900">
      <ScrollView className="flex-1 px-6">
        <View className="py-6">
          <Text className="text-3xl font-bold text-core-neutral-900 dark:text-white">
            Dashboard
          </Text>
          <Text className="text-base text-core-neutral-600 dark:text-core-neutral-400 mt-1">
            Keep up the great work!
          </Text>
        </View>

        {dailyQuote && (
          <View className="bg-core-indigo-50 dark:bg-core-indigo-900/20 p-6 rounded-2xl mb-6">
            <Text className="text-lg font-semibold text-core-indigo-900 dark:text-white mb-2">
              "{dailyQuote.quote}"
            </Text>
            {dailyQuote.author && (
              <Text className="text-sm text-core-indigo-700 dark:text-core-indigo-300">
                — {dailyQuote.author}
              </Text>
            )}
          </View>
        )}

        <View className="flex-row justify-between mb-6">
          <View className="flex-1 bg-core-neutral-50 dark:bg-core-neutral-800 p-4 rounded-2xl mr-2">
            <Text className="text-2xl font-bold text-core-indigo-500">{totalActiveStreaks}</Text>
            <Text className="text-sm text-core-neutral-600 dark:text-core-neutral-400">
              Active Streaks
            </Text>
          </View>
          <View className="flex-1 bg-core-neutral-50 dark:bg-core-neutral-800 p-4 rounded-2xl ml-2">
            <Text className="text-2xl font-bold text-core-flame-500">{longestCurrentStreak}</Text>
            <Text className="text-sm text-core-neutral-600 dark:text-core-neutral-400">
              Longest Streak
            </Text>
          </View>
        </View>

        {userStats && (
          <View className="bg-gradient-to-br from-core-indigo-500 to-core-indigo-700 p-6 rounded-2xl mb-6">
            <Text className="text-white text-lg font-semibold mb-4">Your Progress</Text>
            <View className="items-center">
              <ProgressRing
                progress={xpProgress.percentage}
                size={120}
                strokeWidth={12}
                color="#10B981"
                backgroundColor="rgba(255,255,255,0.2)"
              >
                <View className="items-center">
                  <Text className="text-3xl font-bold text-white">
                    {userStats.current_level}
                  </Text>
                  <Text className="text-xs text-white/80">Level</Text>
                </View>
              </ProgressRing>
              <Text className="text-white/90 mt-4">
                {xpProgress.current} / {xpProgress.needed} XP
              </Text>
            </View>
          </View>
        )}

        <Text className="text-xl font-bold text-core-neutral-900 dark:text-white mb-4">
          Your Habits
        </Text>

        {habits.length === 0 ? (
          <View className="bg-core-neutral-50 dark:bg-core-neutral-800 p-8 rounded-2xl items-center">
            <Text className="text-4xl mb-2">🎯</Text>
            <Text className="text-core-neutral-600 dark:text-core-neutral-400 text-center">
              No habits yet. Go to the Habits tab to create your first one!
            </Text>
          </View>
        ) : (
          habits.map((habit) => {
            const streak = streaks.find(s => s.habit_id === habit.id && s.is_active);
            return (
              <View
                key={habit.id}
                className="bg-white dark:bg-core-neutral-800 p-4 rounded-2xl mb-4 shadow-sm"
              >
                <View className="flex-row items-center justify-between">
                  <View className="flex-1">
                    <Text className="text-lg font-semibold text-core-neutral-900 dark:text-white">
                      {habit.name}
                    </Text>
                    {streak && (
                      <Text className="text-sm text-core-neutral-600 dark:text-core-neutral-400 mt-1">
                        {streak.current_count} days clean
                        {streak.last_check_in && ` • Last: ${getRelativeTime(streak.last_check_in)}`}
                      </Text>
                    )}
                  </View>
                  <StreakFlame streakDays={streak?.current_count || 0} size={50} />
                </View>
              </View>
            );
          })
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
