// import CleverTap from 'clevertap-react-native';
import { Platform } from 'react-native';
import { consoleFunc } from './consoleFunc';

const EventManager = {

  trackEvent: (eventName: string, eventProps: Record<string, any> = {}) => {
    // try {
    //   const props = {
    //     ...eventProps,
    //     timestamp: new Date().toISOString(),
    //     platform: Platform.OS,
    //   };

    //   consoleFunc(`📤 [CleverTap] Event: "${eventName}"`, props);
    //   CleverTap.recordEvent(eventName, props);
    //   console.log(`✅ Event "${eventName}" sent successfully.`);
    // } catch (err) {
    //   console.error(`[CleverTap] Error sending event "${eventName}":`, err);
    // }
  },

  // trackEvent: (eventName: string, eventProps: Record<string, any> = {}) => {
  //   ParentEventManager.trackEvent(eventName, eventProps);
  // },
};

export default EventManager;
