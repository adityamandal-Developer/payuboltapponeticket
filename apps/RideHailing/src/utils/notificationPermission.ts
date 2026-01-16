// src/permissions/notifications.ts
import {Alert, Platform} from 'react-native';
import {
  checkNotifications,
  requestNotifications,
  openSettings,
  NotificationOption,
} from 'react-native-permissions';

export type NotifStatus = 'unavailable' | 'denied' | 'blocked' | 'granted' | 'limited';

const options: NotificationOption[] = Platform.select<NotificationOption[]>({
  ios: ['alert', 'badge', 'sound', 'provisional'],
  android: ['alert', 'badge', 'sound'],
  default: ['alert', 'badge', 'sound'], // <-- ensures not undefined
});

export async function ensureNotificationPermission(): Promise<NotifStatus> {
  const current = await checkNotifications();
  if (current.status === 'granted') return 'granted';

  if (current.status === 'blocked') {
    // User previously blocked — guide to Settings
    Alert.alert(
      'Notifications are off',
      'Please enable notifications in Settings to get updates.',
      [
        {text: 'Cancel', style: 'cancel'},
        {text: 'Open Settings', onPress: () => openSettings()},
      ],
    );
    return 'blocked';
  }

  const {status} = await requestNotifications(options ?? []);
  if (status === 'blocked' || status === 'denied') {
    Alert.alert('Permission needed', 'We use notifications for live ride updates.');
  }
  return status;
}
