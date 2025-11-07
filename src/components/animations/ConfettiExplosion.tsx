import React, { useRef, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import LottieView from 'lottie-react-native';

interface ConfettiExplosionProps {
  trigger: boolean;
  onComplete?: () => void;
}

export const ConfettiExplosion: React.FC<ConfettiExplosionProps> = ({ trigger, onComplete }) => {
  const animationRef = useRef<LottieView>(null);

  useEffect(() => {
    if (trigger && animationRef.current) {
      animationRef.current.play();
    }
  }, [trigger]);

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <LottieView
        ref={animationRef}
        source={require('../../../assets/lottie/confetti.json')}
        autoPlay={false}
        loop={false}
        style={styles.lottie}
        onAnimationFinish={onComplete}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  lottie: {
    width: '100%',
    height: '100%',
  },
});
