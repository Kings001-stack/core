import React from 'react';
import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HabitsScreen() {
  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-core-neutral-900 px-6">
      <View className="py-6">
        <Text className="text-3xl font-bold text-core-neutral-900 dark:text-white">
          Habits
        </Text>
        <Text className="text-base text-core-neutral-600 dark:text-core-neutral-400 mt-1">
          Manage your recovery goals
        </Text>
      </View>
      <View className="flex-1 items-center justify-center">
        <Text className="text-core-neutral-400">Habits screen coming soon</Text>
      </View>
    </SafeAreaView>
  );
}
