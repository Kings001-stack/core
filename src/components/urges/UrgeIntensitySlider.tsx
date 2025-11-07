import React from 'react';
import { View, Text } from 'react-native';
import { MotiView } from 'moti';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  runOnJS,
} from 'react-native-reanimated';
import { triggerIntensityFeedback } from '@/services/haptics';
import { ANIMATION_CONFIG } from '@/utils/constants';

interface UrgeIntensitySliderProps {
  value: number;
  onChange: (value: number) => void;
}

export const UrgeIntensitySlider: React.FC<UrgeIntensitySliderProps> = ({ value, onChange }) => {
  const translateX = useSharedValue((value - 1) * 30);
  const scale = useSharedValue(1);

  const getIntensityColor = (intensity: number): string => {
    if (intensity <= 3) return '#10B981';
    if (intensity <= 7) return '#F59E0B';
    return '#EF4444';
  };

  const gesture = Gesture.Pan()
    .onUpdate((e) => {
      const newTranslateX = Math.max(0, Math.min(270, e.translationX + (value - 1) * 30));
      translateX.value = newTranslateX;
      
      const newValue = Math.round(newTranslateX / 30) + 1;
      if (newValue !== value) {
        runOnJS(onChange)(newValue);
        runOnJS(triggerIntensityFeedback)(newValue);
      }
    })
    .onEnd(() => {
      const finalValue = Math.round(translateX.value / 30) + 1;
      translateX.value = withSpring((finalValue - 1) * 30, ANIMATION_CONFIG.SPRING);
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { scale: scale.value },
    ],
  }));

  return (
    <View className="py-6">
      <Text className="text-lg font-semibold text-core-neutral-700 dark:text-white mb-4">
        Intensity: {value}/10
      </Text>
      
      <View className="h-20 relative">
        <View className="h-2 bg-core-neutral-200 dark:bg-core-neutral-700 rounded-full absolute top-1/2 w-full" />
        
        {[...Array(10)].map((_, i) => (
          <View
            key={i}
            style={{ left: i * 30 }}
            className="absolute top-1/2 w-1 h-4 bg-core-neutral-300 dark:bg-core-neutral-600"
          />
        ))}

        <GestureDetector gesture={gesture}>
          <Animated.View style={[animatedStyle, { position: 'absolute', top: 0 }]}>
            <MotiView
              animate={{
                scale: [1, 1.1, 1],
              }}
              transition={{
                type: 'timing',
                duration: 300,
                loop: true,
              }}
              className="w-20 h-20 rounded-full items-center justify-center shadow-lg"
              style={{ backgroundColor: getIntensityColor(value) }}
            >
              <Text className="text-2xl font-bold text-white">{value}</Text>
            </MotiView>
          </Animated.View>
        </GestureDetector>
      </View>

      <View className="flex-row justify-between mt-4 px-2">
        <Text className="text-xs text-core-neutral-500">Mild</Text>
        <Text className="text-xs text-core-neutral-500">Moderate</Text>
        <Text className="text-xs text-core-neutral-500">Intense</Text>
      </View>
    </View>
  );
};
