import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { triggerLight } from '@/services/haptics';
import { ANIMATION_CONFIG } from '@/utils/constants';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  fullWidth = false,
  icon,
}) => {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.95, ANIMATION_CONFIG.SPRING);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, ANIMATION_CONFIG.SPRING);
  };

  const handlePress = () => {
    triggerLight();
    onPress();
  };

  const variantClasses = {
    primary: 'bg-core-indigo-500',
    secondary: 'bg-core-neutral-700',
    outline: 'border-2 border-core-indigo-500 bg-transparent',
    danger: 'bg-red-500',
  };

  const sizeClasses = {
    sm: 'px-4 py-2',
    md: 'px-6 py-3',
    lg: 'px-8 py-4',
  };

  const textSizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
  };

  return (
    <AnimatedTouchable
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled || loading}
      style={animatedStyle}
      className={`
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${fullWidth ? 'w-full' : ''}
        ${disabled || loading ? 'opacity-50' : ''}
        rounded-xl
        flex-row
        items-center
        justify-center
        shadow-lg
      `}
    >
      {loading ? (
        <ActivityIndicator color="white" />
      ) : (
        <>
          {icon && <>{icon}</>}
          <Text
            className={`
              ${textSizeClasses[size]}
              ${variant === 'outline' ? 'text-core-indigo-500' : 'text-white'}
              font-semibold
              ${icon ? 'ml-2' : ''}
            `}
          >
            {title}
          </Text>
        </>
      )}
    </AnimatedTouchable>
  );
};
