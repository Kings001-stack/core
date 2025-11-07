import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { MotiView } from 'moti';
import { MOODS } from '@/utils/constants';
import { triggerSelection } from '@/services/haptics';
import type { Mood } from '@/types/models';

interface MoodPickerProps {
  selected: Mood | null;
  onChange: (mood: Mood) => void;
}

export const MoodPicker: React.FC<MoodPickerProps> = ({ selected, onChange }) => {
  const handleMoodSelect = (moodId: string) => {
    triggerSelection();
    onChange(moodId as Mood);
  };

  return (
    <View className="py-4">
      <Text className="text-lg font-semibold text-core-neutral-700 dark:text-white mb-4">
        How are you feeling?
      </Text>
      
      <View className="flex-row flex-wrap gap-3">
        {MOODS.map((mood) => (
          <TouchableOpacity
            key={mood.id}
            onPress={() => handleMoodSelect(mood.id)}
            activeOpacity={0.7}
          >
            <MotiView
              animate={{
                scale: selected === mood.id ? 1.1 : 1,
                backgroundColor: selected === mood.id ? '#4F46E5' : '#F3F4F6',
              }}
              transition={{
                type: 'spring',
                stiffness: 180,
                damping: 20,
              }}
              className="px-4 py-3 rounded-2xl items-center min-w-[80px]"
            >
              <Text className="text-3xl mb-1">{mood.emoji}</Text>
              <Text
                className={`text-xs font-medium ${
                  selected === mood.id ? 'text-white' : 'text-core-neutral-600'
                }`}
              >
                {mood.label}
              </Text>
            </MotiView>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};
