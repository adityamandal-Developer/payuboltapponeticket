// useCaptureProtection.ts
import { useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { CaptureProtection } from 'react-native-capture-protection';

type CaptureProtectionOptions = {
  /**
   * If you want to be explicit about which events to block, you can pass:
   * { screenshot: true, record: true, ... }
   * For most cases, leaving this undefined means "block everything".
   * Check the library docs for the full option set.
   */
  screenshot?: boolean;
  record?: boolean;
  // allow other keys from the lib
  [key: string]: any;
};

/**
 * Enable/disable capture protection while this screen is focused.
 *
 * @param enabled - if true, prevent screen capture while focused
 * @param options - passed through to CaptureProtection.prevent()
 */
export function useCaptureProtection(
  enabled: boolean = true,
  options?: CaptureProtectionOptions,
) {
  useFocusEffect(
    useCallback(() => {
      if (!enabled) {
        // Not protecting this screen – do nothing.
        return;
      }

      let cancelled = false;

      (async () => {
        try {
          // Block all capture events (or specific events if options are given)
          if (options) {
            await CaptureProtection.prevent(options);
          } else {
            await CaptureProtection.prevent();
          }
          if (!cancelled) {
            console.log('[CaptureProtection] prevent() applied');
          }
        } catch (e) {
          console.warn('[CaptureProtection] prevent() failed', e);
        }
      })();

      // Cleanup when screen loses focus / unmounts
      return () => {
        cancelled = true;
        (async () => {
          try {
            await CaptureProtection.allow();
            console.log('[CaptureProtection] allow() applied');
          } catch (e) {
            console.warn('[CaptureProtection] allow() failed', e);
          }
        })();
      };
    }, [enabled, JSON.stringify(options)]), // stringify to keep deps simple
  );
}
