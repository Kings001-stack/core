import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import Constants from 'expo-constants';
import { Platform } from 'react-native';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

export async function registerForPushNotificationsAsync() {
  let token;

  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'default',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#4F46E5',
    });
  }

  if (Device.isDevice) {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    
    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    
    if (finalStatus !== 'granted') {
      console.log('Failed to get push token for push notification!');
      return;
    }
    
    token = (
      await Notifications.getExpoPushTokenAsync({
        projectId: Constants.expoConfig?.extra?.eas?.projectId,
      })
    ).data;
  } else {
    console.log('Must use physical device for Push Notifications');
  }

  return token;
}

export async function scheduleDailyReminder(hour: number = 9, minute: number = 0) {
  await Notifications.cancelAllScheduledNotificationsAsync();

  await Notifications.scheduleNotificationAsync({
    content: {
      title: "Keep your streak alive! 🔥",
      body: "Check in now to maintain your discipline.",
      sound: true,
      priority: Notifications.AndroidNotificationPriority.HIGH,
      data: { type: 'daily_reminder' },
    },
    trigger: {
      hour,
      minute,
      repeats: true,
    },
  });
}

export async function sendBadgeUnlockedNotification(badgeName: string) {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: "🏆 Badge Unlocked!",
      body: `You earned "${badgeName}"! Keep up the amazing work!`,
      sound: true,
      data: { type: 'badge_unlocked', badgeName },
    },
    trigger: null,
  });
}

export async function sendStreakDangerNotification(habitName: string, streakDays: number) {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: "⚠️ Don't break your streak!",
      body: `Your ${streakDays}-day streak for "${habitName}" is about to end. Check in now!`,
      sound: true,
      priority: Notifications.AndroidNotificationPriority.HIGH,
      data: { type: 'streak_danger', habitName },
    },
    trigger: null,
  });
}

export async function sendMilestoneNotification(habitName: string, days: number) {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: `🎉 ${days} Days Strong!`,
      body: `Congratulations on ${days} days of discipline with "${habitName}"!`,
      sound: true,
      data: { type: 'milestone', habitName, days },
    },
    trigger: null,
  });
}

export async function cancelAllNotifications() {
  await Notifications.cancelAllScheduledNotificationsAsync();
}
