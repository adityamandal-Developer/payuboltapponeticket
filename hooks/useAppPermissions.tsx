import { useCallback, useEffect, useRef, useState } from 'react';
import { Alert, AppState, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  check,
  request,
  openSettings,
  PERMISSIONS,
  RESULTS,
  checkNotifications,
  requestNotifications,
} from 'react-native-permissions';
import type { Permission, PermissionStatus } from 'react-native-permissions';

const ANDROID_POST_NOTIFICATIONS: Permission =
  (((PERMISSIONS.ANDROID as unknown as { POST_NOTIFICATIONS?: string }).POST_NOTIFICATIONS) ??
    'android.permission.POST_NOTIFICATIONS') as Permission;

type AppPermissionState = {
  location: PermissionStatus | null;
  notifications: PermissionStatus | null;
  allGranted: boolean;
};

const STORAGE_KEY_LAST_PROMPT = '@appPermissions:lastSettingsPromptAt';
const ONE_WEEK_MS = 7 * 24 * 60 * 60 * 1000;

export function useAppPermissions(options?: {
  promptIntervalMs?: number; // default: 1 week
  promptTitle?: string;
  promptMessage?: string;
}) {
  const promptIntervalMs = options?.promptIntervalMs ?? ONE_WEEK_MS;
  const promptTitle = options?.promptTitle ?? 'Enable permissions';
  const promptMessage =
    options?.promptMessage ??
    'For the best experience, please enable Location and Notifications in Settings.';

  const [state, setState] = useState<AppPermissionState>({
    location: null,
    notifications: null,
    allGranted: false,
  });

  // Prevent stacking multiple alerts at once
  const alertOpenRef = useRef(false);

  const maybeShowSettingsPrompt = useCallback(async () => {
    if (alertOpenRef.current) return;

    const now = Date.now();
    const lastStr = await AsyncStorage.getItem(STORAGE_KEY_LAST_PROMPT);
    const last = lastStr ? Number(lastStr) : 0;

    // Rate-limit: once per interval
    if (now - last < promptIntervalMs) return;

    // Store immediately so "Not now" also won't spam again
    await AsyncStorage.setItem(STORAGE_KEY_LAST_PROMPT, String(now));

    alertOpenRef.current = true;
    Alert.alert(promptTitle, promptMessage, [
      {
        text: 'Not now',
        style: 'cancel',
        onPress: () => {
          alertOpenRef.current = false;
        },
      },
      {
        text: 'Open Settings',
        onPress: () => {
          alertOpenRef.current = false;
          openSettings().catch(() => console.warn('Cannot open settings'));
        },
      },
    ]);
  }, [promptIntervalMs, promptTitle, promptMessage]);

  const ensureLocationPermission = useCallback(async (): Promise<PermissionStatus> => {
    const permission = Platform.select({
      ios: PERMISSIONS.IOS.LOCATION_WHEN_IN_USE,
      android: PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION,
    });

    if (!permission) return RESULTS.UNAVAILABLE;

    let status = await check(permission);

    // Ask once if it's requestable
    if (status === RESULTS.DENIED) {
      status = await request(permission);
    }

    return status;
  }, []);

  const ensureNotificationPermission = useCallback(async (): Promise<PermissionStatus> => {
    if (Platform.OS === 'ios') {
      const { status } = await checkNotifications();
      let finalStatus = status;

      if (status === RESULTS.DENIED) {
        const req = await requestNotifications(['alert', 'sound', 'badge'] as any);
        finalStatus = req.status;
      }

      return finalStatus;
    }

    if (Platform.OS === 'android') {
      if (Platform.Version >= 33) {
        let status = await check(ANDROID_POST_NOTIFICATIONS);
        if (status === RESULTS.DENIED) {
          status = await request(ANDROID_POST_NOTIFICATIONS);
        }
        return status;
      }
      return RESULTS.GRANTED;
    }

    return RESULTS.UNAVAILABLE;
  }, []);

  const ensurePermissions = useCallback(async () => {
    try {
      const [location, notifications] = await Promise.all([
        ensureLocationPermission(),
        ensureNotificationPermission(),
      ]);

      const isGranted = (s: PermissionStatus) => s === RESULTS.GRANTED || s === RESULTS.LIMITED;

      const allGranted = isGranted(location) && isGranted(notifications);

      setState({ location, notifications, allGranted });
      if (!allGranted) {
        await maybeShowSettingsPrompt();
      }
    } catch (e) {
      console.error('Error ensuring permissions:', e);
    }
  }, [ensureLocationPermission, ensureNotificationPermission, maybeShowSettingsPrompt]);

  useEffect(() => {
    ensurePermissions();
  }, [ensurePermissions]);
  useEffect(() => {
    const sub = AppState.addEventListener('change', (next) => {
      if (next === 'active') ensurePermissions();
    });
    return () => sub.remove();
  }, [ensurePermissions]);

  return {
    ...state,
    ensurePermissions,
    refresh: ensurePermissions,
  };
}
