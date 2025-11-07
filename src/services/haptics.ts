import * as Haptics from 'expo-haptics';

export const triggerLight = () => {
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
};

export const triggerMedium = () => {
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
};

export const triggerHeavy = () => {
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
};

export const triggerSuccess = () => {
  Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
};

export const triggerWarning = () => {
  Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
};

export const triggerError = () => {
  Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
};

export const triggerSelection = () => {
  Haptics.selectionAsync();
};

export const triggerCelebration = async () => {
  await triggerHeavy();
  setTimeout(() => triggerHeavy(), 100);
  setTimeout(() => triggerHeavy(), 200);
};

export const triggerIntensityFeedback = (intensity: number) => {
  if (intensity <= 3) {
    triggerLight();
  } else if (intensity <= 7) {
    triggerMedium();
  } else {
    triggerHeavy();
  }
};
