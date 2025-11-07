import React from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { supabase } from '@/services/supabase/client';
import { useCoreStore } from '@/store/useCoreStore';
import { Button } from '@/components/common/Button';

export default function ProfileScreen() {
  const { profile, userStats, reset } = useCoreStore();

  const handleLogout = async () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await supabase.auth.signOut();
            reset();
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-core-neutral-900 px-6">
      <View className="py-6">
        <Text className="text-3xl font-bold text-core-neutral-900 dark:text-white">
          Profile
        </Text>
      </View>

      <View className="bg-core-neutral-50 dark:bg-core-neutral-800 p-6 rounded-2xl mb-6">
        <Text className="text-lg font-semibold text-core-neutral-900 dark:text-white mb-2">
          {profile?.email}
        </Text>
        {userStats && (
          <View className="mt-4">
            <Text className="text-core-neutral-600 dark:text-core-neutral-400">
              Level {userStats.current_level} • {userStats.total_xp} XP
            </Text>
            <Text className="text-core-neutral-600 dark:text-core-neutral-400">
              {userStats.total_check_ins} total check-ins
            </Text>
          </View>
        )}
      </View>

      <Button title="Logout" onPress={handleLogout} variant="danger" fullWidth />
    </SafeAreaView>
  );
}
