import notifee, { AndroidImportance } from '@notifee/react-native';
import { FirebaseMessagingTypes } from '@react-native-firebase/messaging';

type OnDisplayNotificationPayload = {
    remoteMessage: FirebaseMessagingTypes.RemoteMessage;
};

export const onDisplayNotification = async ({ remoteMessage }: OnDisplayNotificationPayload) => {
    const channelId = await notifee.createChannel({
        id: 'default',
        name: 'Default Channel',
        importance: AndroidImportance.HIGH,
    });

    const title = remoteMessage.notification?.title ?? 'New notification';

    const body = remoteMessage.notification?.body ?? '';

    await notifee.displayNotification({
        title,
        body,
        android: {
            channelId,
            smallIcon: 'ic_launcher',
            pressAction: { id: 'default' },
        },
    });
};
