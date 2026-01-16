import DeviceBrightness from '@adrianso/react-native-device-brightness';
import { useEffect, useRef } from 'react';
import { AppState, AppStateStatus } from 'react-native';

export const useSetBrightness = (level: number = 1) => {
  const originalRef = useRef<number | null>(null);
  const appStateRef = useRef<AppStateStatus>(AppState.currentState);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;

    const init = async () => {
      try {
        if (originalRef.current == null) {
          const cur = await DeviceBrightness.getBrightnessLevel();
          if (!mountedRef.current) return;
          originalRef.current = cur;
        }
        await DeviceBrightness.setBrightnessLevel(level);
      } catch (e) {
        console.warn('useSetBrightness init failed', e);
      }
    };

    init();

    const onChange = async (nextState: AppStateStatus) => {
      const prev = appStateRef.current;
      appStateRef.current = nextState;

      const restore = async () => {
        const orig = originalRef.current;
        if (typeof orig === 'number') {
          try {
            await DeviceBrightness.setBrightnessLevel(orig);
          } catch (e) {
            console.warn('restore failed', e);
          }
        }
      };

      const apply = async () => {
        try {
          await DeviceBrightness.setBrightnessLevel(level);
        } catch (e) {
          console.warn('apply failed', e);
        }
      };
      if (prev === 'active' && (nextState === 'inactive' || nextState === 'background')) {
        restore();
      }

      if ((prev === 'inactive' || prev === 'background') && nextState === 'active') {
        apply();
      }
    };

    const sub = AppState.addEventListener('change', onChange);

    return () => {
      mountedRef.current = false;
      sub.remove?.();
      const orig = originalRef.current;
      if (typeof orig === 'number') {
        DeviceBrightness.setBrightnessLevel(orig).catch((e) =>
          console.warn('unmount restore failed', e)
        );
      }
    };
  }, [level]);
};
