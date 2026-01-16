import { useState, useEffect, useRef, useCallback } from 'react';
import {
  Alert,
  NativeEventEmitter,
  NativeModules,
  Platform,
  PermissionsAndroid,
} from 'react-native';
import axios from 'axios';
import PayUUPIBoltUiSdk from 'payu-upi-bolt-ui-rn';
import PayUBizSdk from 'payu-non-seam-less-react';

export interface PaymentData {
  amount: string;
  phone: string;
  email: string;
  productInfo: string;
  firstName: string;
  refId: string;

  appReferenceId?: string;
  gateway?: string;
  webhook?: string;

  initConfig?: any;
  paymentConfig?: any;
}

export const useCommonPayU = (API_BASE_URL: string | undefined) => {
  const [loading, setLoading] = useState(false);
  const [activeGateway, setActiveGateway] = useState<'BOLT' | 'PG' | null>(
    null,
  );
  // const [isUPIManagementOpen, setIsUPIManagementOpen] = useState<boolean>(false);

  // Updated type definition to include onCancel
  const callbacksRef = useRef<{
    onSuccess?: (res: any) => void;
    onFailure?: (res: any) => void;
    onCancel?: (res: any) => void;
  }>({});

  useEffect(() => {
    let boltListeners: any[] = [];
    let pgListeners: any[] = [];

    if (activeGateway === 'BOLT') {
      console.log('Mounting BOLT Listeners');
      const boltEmitter = new NativeEventEmitter(PayUUPIBoltUiSdk);

      // BOLT Hash
      boltListeners.push(
        boltEmitter.addListener('generateHash', async data => {
          console.log('[Bolt] Hash Requested:', data);
          try {
            const response = await axios.post(
              `${API_BASE_URL}/payment/payu/hash/bolt`,
              { hashName: data.hashName, hashString: data.hashString },
            );
            const result = {
              hashName: data.hashName,
              [data.hashName]: response.data[data.hashName],
            };
            PayUUPIBoltUiSdk.hashGenerated(result);
          } catch (error) {
            console.error('[Bolt] Hash Error:', error);
          }
        }),
      );

      // BOLT Success
      boltListeners.push(
        boltEmitter.addListener('onPayUSuccess', response => {
          console.log('[Bolt] Success:', response);
          setLoading(false);
          setActiveGateway(null);
          // setIsUPIManagementOpen(false);
          if (callbacksRef.current.onSuccess) {
            callbacksRef.current.onSuccess(response);
          } else {
            Alert.alert('Success', `Txn ID: ${response.txnid}`);
          }
        }),
      );

      // BOLT Failure
      boltListeners.push(
        boltEmitter.addListener('onPayUFailure', response => {
          console.log('[Bolt] Failure:', response);
          setLoading(false);
          setActiveGateway(null);
          // setIsUPIManagementOpen(false);
          if (callbacksRef.current.onFailure) {
            callbacksRef.current.onFailure(response);
          } else {
            Alert.alert('Failure', response.message || 'Transaction Failed');
          }
        }),
      );

      // BOLT Cancel (Updated to use callback)
      boltListeners.push(
        boltEmitter.addListener('onPayUCancel', response => {
          console.log('[Bolt] Cancel:', response);
          setLoading(false);
          setActiveGateway(null);
          // setIsUPIManagementOpen(false);
          if (callbacksRef.current.onCancel) {
            callbacksRef.current.onCancel(response);
          } else {
            Alert.alert('Cancelled', JSON.stringify(response));
          }
        }),
      );
    } else if (activeGateway === 'PG') {
      console.log('PG Listeners');
      const { PayUBizSdk: PayUNativeModule } = NativeModules;
      const pgEmitter = new NativeEventEmitter(PayUNativeModule);

      // PG Hash
      pgListeners.push(
        pgEmitter.addListener('generateHash', async e => {
          console.log('[PG] Hash Requested:', e);
          try {
            const payload: any = {
              hashName: e.hashName,
              hashString: e.hashString,
            };
            if (e.postSalt) payload.postSalt = e.postSalt;

            const response = await axios.post(
              `${API_BASE_URL}/payment/payu/hash/gateway`,
              payload,
            );

            const result = { [e.hashName]: response.data[e.hashName] };
            PayUBizSdk.hashGenerated(result);
          } catch (error) {
            console.error('[PG] Hash Error:', error);
          }
        }),
      );

      //PG Success
      pgListeners.push(
        pgEmitter.addListener('onPaymentSuccess', e => {
          console.log('[PG] Success:', e);
          setLoading(false);
          setActiveGateway(null);
          if (callbacksRef.current.onSuccess) callbacksRef.current.onSuccess(e);
        }),
      );

      //PG Failure
      pgListeners.push(
        pgEmitter.addListener('onPaymentFailure', e => {
          console.log('[PG] Failure:', e);
          setLoading(false);
          setActiveGateway(null);
          if (callbacksRef.current.onFailure) callbacksRef.current.onFailure(e);
        }),
      );

      //PG Cancel
      pgListeners.push(
        pgEmitter.addListener('onPaymentCancel', e => {
          console.log('[PG] Cancel:', e);
          setLoading(false);
          setActiveGateway(null);
          if (callbacksRef.current.onCancel) callbacksRef.current.onCancel(e);
        }),
      );
    }

    console.log('boltListenersboltListenersboltListeners', boltListeners);
    return () => {
      console.log(`cleaning up for: ${activeGateway}`);
      boltListeners.forEach(sub => sub.remove());
      pgListeners.forEach(sub => sub.remove());
    };
  }, [activeGateway, API_BASE_URL]);

  const initiateBolt = useCallback(
    async (
      data: PaymentData,
      callbacks?: {
        onSuccess?: (res: any) => void;
        onFailure?: (res: any) => void;
        onCancel?: (res: any) => void;
      },
    ) => {
      callbacksRef.current = callbacks || {};
      setActiveGateway('BOLT');
      setLoading(true);

      try {
        if (Platform.OS === 'android') {
          const granted = await PermissionsAndroid.requestMultiple([
            PermissionsAndroid.PERMISSIONS.READ_PHONE_STATE,
            PermissionsAndroid.PERMISSIONS.SEND_SMS,
          ]);
          if (
            granted['android.permission.READ_PHONE_STATE'] !==
            PermissionsAndroid.RESULTS.GRANTED ||
            granted['android.permission.SEND_SMS'] !==
            PermissionsAndroid.RESULTS.GRANTED
          ) {
            Alert.alert(
              'Permission Error',
              'SMS permissions required for UPI Bolt',
            );
            setLoading(false);
            setActiveGateway(null);
            return;
          }
        }
        if (data.initConfig && data.paymentConfig) {
          console.log('Initializing BOLT SDK...');
          console.log('data for bolt', data);
          PayUUPIBoltUiSdk.initSDK(data.initConfig);
          PayUUPIBoltUiSdk.payURegisterAndPay(data.paymentConfig);
        } else {
          console.error('Missing BOLT configuration in payload');
          setLoading(false);
          setActiveGateway(null);
        }
      } catch (error) {
        console.error('BOLT Init Error', error);
        setLoading(false);
        setActiveGateway(null);
      }
    },
    [],
  );

  const openUpiManagement = useCallback(
    async (
      data: any,
      isOpenUpiManagement: boolean = false,
      callbacks?: {
        onSuccess?: (res: any) => void;
        onFailure?: (res: any) => void;
        onCancel?: (res: any) => void;
      },
    ) => {
      callbacksRef.current = callbacks || {};
      setActiveGateway('BOLT');
      setLoading(true);

      try {
        if (Platform.OS === 'android') {
          const granted = await PermissionsAndroid.requestMultiple([
            PermissionsAndroid.PERMISSIONS.READ_PHONE_STATE,
            PermissionsAndroid.PERMISSIONS.SEND_SMS,
          ]);
          if (
            granted['android.permission.READ_PHONE_STATE'] !==
            PermissionsAndroid.RESULTS.GRANTED ||
            granted['android.permission.SEND_SMS'] !==
            PermissionsAndroid.RESULTS.GRANTED
          ) {
            Alert.alert(
              'Permission Error',
              'SMS permissions required for UPI Bolt',
            );
            setLoading(false);
            setActiveGateway(null);
            return;
          }
        }
        if (isOpenUpiManagement) {
          // console.log('UPI Management config --> ', data);
          // PayUUPIBoltUiSdk.initSDK(data);
          // // setIsUPIManagementOpen(true);
          // PayUUPIBoltUiSdk.openUPIManagement('ALL');
          // console.log('hello');

          console.log('UPI Management config --> ', data);
          PayUUPIBoltUiSdk.initSDK(data);
          // setIsUPIManagementOpen(true);

          // FIX: Add a small delay to separate initSDK from openUPIManagement
          // This prevents the native back-stack from getting corrupted on the first launch
          setTimeout(() => {
            PayUUPIBoltUiSdk.openUPIManagement('ALL');
          }, 300);

          console.log('hello')


        } else {
          console.error('Missing BOLT configuration in payload');
          setLoading(false);
          setActiveGateway(null);
        }
      } catch (error) {
        console.error('BOLT Init Error', error);
        setLoading(false);
        setActiveGateway(null);
      }
    },
    [],
  );

  const initiatePG = useCallback(
    async (
      data: PaymentData,
      callbacks?: {
        onSuccess?: (res: any) => void;
        onFailure?: (res: any) => void;
        onCancel?: (res: any) => void;
      },
    ) => {
      callbacksRef.current = callbacks || {};
      setActiveGateway('PG');
      setLoading(true);

      try {
        const initiatePayload = {
          amount: Number(data.amount),
          productInfo: data.productInfo,
          firstname: data.firstName,
          email: data.email,
          phone: data.phone,
          appReferenceId: data.appReferenceId,
          gateway: data.gateway,
          surl: 'https://cbjs.payu.in/sdk/success',
          furl: 'https://cbjs.payu.in/sdk/failure',
          refId: data.refId,
          clientId: ['oneticket'],
          webhook: data.webhook,
        };

        const response = await axios.post(
          `${API_BASE_URL}/payment/payu/initiate`,
          initiatePayload,
        );

        const paymentObject = {
          payUPaymentParams: response.data.data.paymentConfig,
        };
        console.log('paymentObject ---> ', paymentObject);

        PayUBizSdk.openCheckoutScreen(paymentObject);
      } catch (error) {
        console.error('PG Init Error', error);
        Alert.alert('Error', 'Failed to initiate PG payment');
        setLoading(false);
        setActiveGateway(null);
      }
    },
    [API_BASE_URL],
  );

  return {
    loading,
    initiateBolt,
    initiatePG,
    openUpiManagement,
  };
};

// import { useState, useEffect, useRef, useCallback } from 'react';
// import {
//   Alert,
//   NativeEventEmitter,
//   NativeModules,
//   Platform,
//   PermissionsAndroid,
// } from 'react-native';
// import axios from 'axios';
// import PayUUPIBoltUiSdk from 'payu-upi-bolt-ui-rn';
// import PayUBizSdk from 'payu-non-seam-less-react';

// export interface PaymentData {
//   amount: string;
//   phone: string;
//   email: string;
//   productInfo: string;
//   firstName: string;
//   refId: string;

//   appReferenceId?: string;
//   gateway?: string;
//   webhook?: string;

//   initConfig?: any;
//   paymentConfig?: any;
// }

// export const useCommonPayU = (API_BASE_URL: string | undefined) => {
//   const [loading, setLoading] = useState(false);
//   const [activeGateway, setActiveGateway] = useState<'BOLT' | 'PG' | null>(
//     null,
//   );

//   const callbacksRef = useRef<{
//     onSuccess?: (res: any) => void;
//     onFailure?: (res: any) => void;
//   }>({});

//   useEffect(() => {
//     let boltListeners: any[] = [];
//     let pgListeners: any[] = [];

//     if (activeGateway === 'BOLT') {
//       console.log('Mounting BOLT Listeners');
//       const boltEmitter = new NativeEventEmitter(PayUUPIBoltUiSdk);

//       // BOLT Hash
//       boltListeners.push(
//         boltEmitter.addListener('generateHash', async data => {
//           console.log('[Bolt] Hash Requested:', data);
//           try {
//             const response = await axios.post(
//               `${API_BASE_URL}/payment/payu/hash/bolt`,
//               { hashName: data.hashName, hashString: data.hashString },
//             );
//             const result = {
//               hashName: data.hashName,
//               [data.hashName]: response.data[data.hashName],
//             };
//             PayUUPIBoltUiSdk.hashGenerated(result);
//           } catch (error) {
//             console.error('[Bolt] Hash Error:', error);
//           }
//         }),
//       );

//       // BOLT Success
//       boltListeners.push(
//         boltEmitter.addListener('onPayUSuccess', response => {
//           console.log('[Bolt] Success:', response);
//           setLoading(false);
//           setActiveGateway(null);
//           if (callbacksRef.current.onSuccess) {
//             callbacksRef.current.onSuccess(response);
//           } else {
//             Alert.alert('Success', `Txn ID: ${response.txnid}`);
//           }
//         }),
//       );

//       // BOLT Failure
//       boltListeners.push(
//         boltEmitter.addListener('onPayUFailure', response => {
//           console.log('[Bolt] Failure:', response);
//           setLoading(false);
//           setActiveGateway(null);
//           if (callbacksRef.current.onFailure) {
//             callbacksRef.current.onFailure(response);
//           } else {
//             Alert.alert('Failure', response.message || 'Transaction Failed');
//           }
//         }),
//       );
//     } else if (activeGateway === 'PG') {
//       console.log('PG Listeners');
//       const { PayUBizSdk: PayUNativeModule } = NativeModules;
//       const pgEmitter = new NativeEventEmitter(PayUNativeModule);

//       // PG Hash
//       pgListeners.push(
//         pgEmitter.addListener('generateHash', async e => {
//           console.log('[PG] Hash Requested:', e);
//           try {
//             const payload: any = {
//               hashName: e.hashName,
//               hashString: e.hashString,
//             };
//             if (e.postSalt) payload.postSalt = e.postSalt;

//             const response = await axios.post(
//               `${API_BASE_URL}/payment/payu/hash/gateway`,
//               payload,
//             );

//             const result = { [e.hashName]: response.data[e.hashName] };
//             PayUBizSdk.hashGenerated(result);
//           } catch (error) {
//             console.error('[PG] Hash Error:', error);
//           }
//         }),
//       );

//       //PG Success
//       pgListeners.push(
//         pgEmitter.addListener('onPaymentSuccess', e => {
//           console.log('[PG] Success:', e);
//           setLoading(false);
//           setActiveGateway(null);
//           if (callbacksRef.current.onSuccess) callbacksRef.current.onSuccess(e);
//         }),
//       );

//       //PG Failure
//       pgListeners.push(
//         pgEmitter.addListener('onPaymentFailure', e => {
//           console.log('[PG] Failure:', e);
//           setLoading(false);
//           setActiveGateway(null);
//           if (callbacksRef.current.onFailure) callbacksRef.current.onFailure(e);
//         }),
//       );

//       //PG Cancel
//       pgListeners.push(
//         pgEmitter.addListener('onPaymentCancel', e => {
//           console.log('[PG] Cancel:', e);
//           setLoading(false);
//           setActiveGateway(null);
//         }),
//       );
//     }

//     return () => {
//       console.log(`cleaning up for: ${activeGateway}`);
//       boltListeners.forEach(sub => sub.remove());
//       pgListeners.forEach(sub => sub.remove());
//     };
//   }, [activeGateway, API_BASE_URL]);

//   const initiateBolt = useCallback(
//     async (
//       data: PaymentData,
//       callbacks?: {
//         onSuccess?: (res: any) => void;
//         onFailure?: (res: any) => void;
//       },
//     ) => {
//       callbacksRef.current = callbacks || {};
//       setActiveGateway('BOLT');
//       setLoading(true);

//       try {
//         if (Platform.OS === 'android') {
//           const granted = await PermissionsAndroid.requestMultiple([
//             PermissionsAndroid.PERMISSIONS.READ_PHONE_STATE,
//             PermissionsAndroid.PERMISSIONS.SEND_SMS,
//           ]);
//           if (
//             granted['android.permission.READ_PHONE_STATE'] !==
//               PermissionsAndroid.RESULTS.GRANTED ||
//             granted['android.permission.SEND_SMS'] !==
//               PermissionsAndroid.RESULTS.GRANTED
//           ) {
//             Alert.alert(
//               'Permission Error',
//               'SMS permissions required for UPI Bolt',
//             );
//             setLoading(false);
//             setActiveGateway(null);
//             return;
//           }
//         }
//         if (data.initConfig && data.paymentConfig) {
//           console.log('Initializing BOLT SDK...');
//           console.log('data for bolt', data);
//           PayUUPIBoltUiSdk.initSDK(data.initConfig);
//           PayUUPIBoltUiSdk.payURegisterAndPay(data.paymentConfig);
//         } else {
//           console.error('Missing BOLT configuration in payload');
//           setLoading(false);
//           setActiveGateway(null);
//         }
//       } catch (error) {
//         console.error('BOLT Init Error', error);
//         setLoading(false);
//         setActiveGateway(null);
//       }
//     },
//     [],
//   );

//   const openUpiManagement = useCallback(
//     async (
//       data: any,
//       isOpenUpiManagement: boolean = false,
//       callbacks?: {
//         onSuccess?: (res: any) => void;
//         onFailure?: (res: any) => void;
//       },
//     ) => {
//       callbacksRef.current = callbacks || {};
//       setActiveGateway('BOLT');
//       setLoading(true);

//       try {
//         if (Platform.OS === 'android') {
//           const granted = await PermissionsAndroid.requestMultiple([
//             PermissionsAndroid.PERMISSIONS.READ_PHONE_STATE,
//             PermissionsAndroid.PERMISSIONS.SEND_SMS,
//           ]);
//           if (
//             granted['android.permission.READ_PHONE_STATE'] !==
//               PermissionsAndroid.RESULTS.GRANTED ||
//             granted['android.permission.SEND_SMS'] !==
//               PermissionsAndroid.RESULTS.GRANTED
//           ) {
//             Alert.alert(
//               'Permission Error',
//               'SMS permissions required for UPI Bolt',
//             );
//             setLoading(false);
//             setActiveGateway(null);
//             return;
//           }
//         }
//         if (isOpenUpiManagement) {
//           console.log('UPI Management config --> ', data);
//           PayUUPIBoltUiSdk.initSDK(data);

//           PayUUPIBoltUiSdk.openUPIManagement('ALL');
//         } else {
//           console.error('Missing BOLT configuration in payload');
//           setLoading(false);
//           setActiveGateway(null);
//         }
//       } catch (error) {
//         console.error('BOLT Init Error', error);
//         setLoading(false);
//         setActiveGateway(null);
//       }
//     },
//     [],
//   );

//   const initiatePG = useCallback(
//     async (
//       data: PaymentData,
//       callbacks?: {
//         onSuccess?: (res: any) => void;
//         onFailure?: (res: any) => void;
//       },
//     ) => {
//       callbacksRef.current = callbacks || {};
//       setActiveGateway('PG');
//       setLoading(true);

//       try {
//         const initiatePayload = {
//           amount: Number(data.amount),
//           productInfo: data.productInfo,
//           firstname: data.firstName,
//           email: data.email,
//           phone: data.phone,
//           appReferenceId: data.appReferenceId,
//           gateway: data.gateway,
//           surl: 'https://cbjs.payu.in/sdk/success',
//           furl: 'https://cbjs.payu.in/sdk/failure',
//           refId: data.refId,
//           clientId: ['oneticket'],
//           webhook: data.webhook,
//         };

//         const response = await axios.post(
//           `${API_BASE_URL}/payment/payu/initiate`,
//           initiatePayload,
//         );

//         const paymentObject = {
//           payUPaymentParams: response.data.data.paymentConfig,
//         };
//         console.log('paymentObject ---> ', paymentObject);

//         PayUBizSdk.openCheckoutScreen(paymentObject);
//       } catch (error) {
//         console.error('PG Init Error', error);
//         Alert.alert('Error', 'Failed to initiate PG payment');
//         setLoading(false);
//         setActiveGateway(null);
//       }
//     },
//     [API_BASE_URL],
//   );

//   return {
//     loading,
//     initiateBolt,
//     initiatePG,
//     openUpiManagement,
//   };
// };
