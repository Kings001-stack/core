import React, { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  interpolate,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { getFlameIntensity } from '@/utils/streakCalculator';

interface StreakFlameProps {
  streakDays: number;
  size?: number;
}

export const StreakFlame: React.FC<StreakFlameProps> = ({ streakDays, size = 60 }) => {
  const flicker = useSharedValue(0);
  const glow = useSharedValue(0);
  const intensity = getFlameIntensity(streakDays);

  useEffect(() => {
    flicker.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 800 }),
        withTiming(0, { duration: 800 })
      ),
      -1,
      true
    );

    glow.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 1500 }),
        withTiming(0, { duration: 1500 })
      ),
      -1,
      true
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    const scale = interpolate(flicker.value, [0, 1], [0.95, 1.05]);
    const opacity = interpolate(flicker.value, [0, 1], [0.8, 1]);

    return {
      transform: [{ scale }],
      opacity,
    };
  });

  const glowStyle = useAnimatedStyle(() => {
    const glowOpacity = interpolate(glow.value, [0, 1], [0.2, 0.4]) * intensity;

    return {
      opacity: glowOpacity,
    };
  });

  const getFlameColors = (): string[] => {
    if (streakDays === 0) return ['#9CA3AF', '#6B7280'];
    if (streakDays < 7) return ['#FF6B35', '#F59E0B'];
    if (streakDays < 30) return ['#F59E0B', '#4F46E5'];
    if (streakDays < 100) return ['#8B5CF6', '#4F46E5'];
    return ['#10B981', '#059669'];
  };

  const colors = getFlameColors();

  return (
    <View style={{ width: size, height: size }} className="items-center justify-center">
      <Animated.View
        style={[glowStyle, { position: 'absolute' }]}
        className="w-full h-full rounded-full"
      >
        <LinearGradient
          colors={[...colors, 'transparent']}
          style={{ width: size * 1.5, height: size * 1.5 }}
          className="rounded-full"
        />
      </Animated.View>

      <Animated.View style={animatedStyle}>
        <View style={{ width: size, height: size }}>
          <LinearGradient
            colors={colors}
            start={{ x: 0.5, y: 0 }}
            end={{ x: 0.5, y: 1 }}
            className="w-full h-full rounded-full items-center justify-center"
          >
            <View className="items-center">
              <Text className="text-3xl">🔥</Text>
            </View>
          </LinearGradient>
        </View>
      </Animated.View>
    </View>
  );
};
