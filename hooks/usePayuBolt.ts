import { useState, useEffect } from 'react';
import {
  Alert,
  NativeEventEmitter,
  PermissionsAndroid,
  Platform,
  NativeModules,
} from 'react-native';
import axios from 'axios';
import PayUUPIBoltUiSdk from 'payu-upi-bolt-ui-rn';

const payUBoltEventEmitter = new NativeEventEmitter(PayUUPIBoltUiSdk);
export const usePayUBolt = (PAYMENT_URL: string | undefined) => {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Hash Generation Listener
    console.info('BOLT ACTIVATED');
    const hashSubscription = payUBoltEventEmitter.addListener(
      'generateHash',
      async data => {
        console.log('[BoltUI] Hash Requested:', data);
        try {
          const response = await axios.post(
            `${PAYMENT_URL}/payment/payu/hash/bolt`,
            {
              hashName: data.hashName,
              hashString: data.hashString,
            },
          );

          const result = {
            hashName: data.hashName,
            [data.hashName]: response.data[data.hashName],
          };
          console.log('Hash Generated:', result);
          PayUUPIBoltUiSdk.hashGenerated(result);
        } catch (error) {
          console.error('[BoltUI] Hash Error:', error);
        }
      },
    );

    // Success Listener
    const successSubscription = payUBoltEventEmitter.addListener(
      'onPayUSuccess',
      async response => {
        console.log('[BoltUI] Success:', response);
        Alert.alert(
          'Success',

          `Txn ID: ${response.txnid}\nStatus: ${response.status},
          response ---> ${JSON.stringify(response)}
          `,
        );
        await axios.post(
          'https://calligraphical-unlanguidly-joanna.ngrok-free.dev/api/v1/payment/payu/webhook',
          response,
        );
        setLoading(false);
      },
    );

    // Failure Listener
    const failureSubscription = payUBoltEventEmitter.addListener(
      'onPayUFailure',
      response => {
        console.log('[BoltUI] Failure:', response);
        Alert.alert('Failure', response.message || 'Transaction Failed');
        setLoading(false);
      },
    );

    // Cancel Listener
    const cancelSubscription = payUBoltEventEmitter.addListener(
      'onPayUCancel',
      response => {
        console.log('[BoltUI] Payment Cancel');
        Alert.alert('Cancelled', response.message || 'Payment Cancelled');
        setLoading(false);
      },
    );

    return () => {
      hashSubscription.remove();
      successSubscription.remove();
      failureSubscription.remove();
      cancelSubscription.remove();
    };
  }, [PAYMENT_URL]);

  const requestPermissions = async () => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.requestMultiple([
          PermissionsAndroid.PERMISSIONS.READ_PHONE_STATE,
          PermissionsAndroid.PERMISSIONS.SEND_SMS,
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        ]);

        if (
          granted['android.permission.READ_PHONE_STATE'] ===
            PermissionsAndroid.RESULTS.GRANTED &&
          granted['android.permission.SEND_SMS'] ===
            PermissionsAndroid.RESULTS.GRANTED
        ) {
          return true;
        } else {
          Alert.alert(
            'Permission Error',
            'SMS and Phone permissions are required.',
          );
          return false;
        }
      } catch (err) {
        console.warn(err);
        return false;
      }
    }
    return true;
  };

  const openUPIManagement = async () => {
    const hasPermission = await requestPermissions();
    if (!hasPermission) return;

    try {
      const config = {
        merchantName: 'PayU',
        merchantKey: 'smsplus',
        phone: '917477470058',
        email: 'test@example.com',
        requestId: `oneticket_${Date.now()}`,
        pluginTypes: ['BHIM'],
        isProduction: false,
        issuingBanks: ['AXIS'],
        refId: 'oneticket',
        clientId: ['oneticket'],
      };
      console.log('UPI Management config --> ', config);
      PayUUPIBoltUiSdk.initSDK(config);

      console.log('INIT DONE');
      const allModuleNames = Object.keys(NativeModules);
      const payuModules = allModuleNames.filter(name =>
        name.toLowerCase().includes('pay'),
      );

      let NativeBolt =
        payuModules.length > 0
          ? NativeModules[payuModules[0]]
          : NativeModules.PayUUPIBoltUI || NativeModules.PayUUPIBoltUISdk;

      if (NativeBolt && NativeBolt.payUUPIBoltUserSettings) {
        NativeBolt.payUUPIBoltUserSettings('ALL');
      } else {
        console.error('Native Module method missing');
      }
    } catch (error) {
      console.error('Management Error:', error);
      Alert.alert('Error', 'Failed to open UPI settings');
    }
  };

  return {
    loading,
    openUPIManagement,
  };
};
