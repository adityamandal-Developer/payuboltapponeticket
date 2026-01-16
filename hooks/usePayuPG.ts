import { useEffect, useRef, useState } from 'react';
import { NativeModules, NativeEventEmitter, Alert } from 'react-native';
import PayUBizSdk from 'payu-non-seam-less-react';
import axios from 'axios';

interface HashGenerateEvent {
  hashName: string;
  hashString: string;
  postSalt?: string;
}

interface PaymentData {
  appReferenceId: string;
  amount: string;
  gateway: string;
  email: string;
  phone: string;
  firstName: string;
  productInfo: string;
  refId: string;
  webhook: string;
}

interface PaymentCallbacks {
  onSuccess?: (response: any) => void;
  onFailure?: (response: any) => void;
  onCancel?: (isTxnInitiated: boolean) => void;
  onError?: (error: any) => void;
}

interface UsePayUGatewayReturn {
  initiatePayment: (
    paymentData: PaymentData,
    callbacks?: PaymentCallbacks,
  ) => Promise<void>;
  loading: boolean;
}

export const usePayuPG = (
  API_BASE_URL: string | undefined,
): UsePayUGatewayReturn => {
  const [loading, setLoading] = useState(false);

  const paymentSuccessListener = useRef<any>(null);
  const paymentFailureListener = useRef<any>(null);
  const paymentCancelListener = useRef<any>(null);
  const errorListener = useRef<any>(null);
  const generateHashListener = useRef<any>(null);

  const callbacksRef = useRef<PaymentCallbacks>({});

  useEffect(() => {
    const { PayUBizSdk: PayUNativeModule } = NativeModules;

    const payUEventEmitter = new NativeEventEmitter(PayUNativeModule);

    paymentSuccessListener.current = payUEventEmitter.addListener(
      'onPaymentSuccess',
      handlePaymentSuccess,
    );
    paymentFailureListener.current = payUEventEmitter.addListener(
      'onPaymentFailure',
      handlePaymentFailure,
    );
    paymentCancelListener.current = payUEventEmitter.addListener(
      'onPaymentCancel',
      handlePaymentCancel,
    );
    errorListener.current = payUEventEmitter.addListener(
      'onError',
      handleError,
    );
    generateHashListener.current = payUEventEmitter.addListener(
      'generateHash',
      handleGenerateHash,
    );

    return () => {
      paymentSuccessListener.current?.remove();
      paymentFailureListener.current?.remove();
      paymentCancelListener.current?.remove();
      errorListener.current?.remove();
      generateHashListener.current?.remove();
    };
  });

  const handlePaymentSuccess = (e: any) => {
    console.log('Payment Success:', e);

    if (callbacksRef.current.onSuccess) {
      callbacksRef.current.onSuccess(e);
    } else {
      Alert.alert('Payment Success', JSON.stringify(e, null, 2));
    }
  };

  const handlePaymentFailure = (e: any) => {
    console.log('Payment Failure:', e);

    if (callbacksRef.current.onFailure) {
      callbacksRef.current.onFailure(e);
    } else {
      Alert.alert('Payment Failed', JSON.stringify(e.payuResponse, null, 2));
    }
  };

  const handlePaymentCancel = (e: any) => {
    console.log('Payment Cancelled:', e);

    if (callbacksRef.current.onCancel) {
      callbacksRef.current.onCancel(e);
    } else {
      Alert.alert('Payment Cancelled', `Transaction Initiated: ${e}`);
    }
  };

  const handleError = (e: any) => {
    console.log('Payment Error:', e);

    if (callbacksRef.current.onError) {
      callbacksRef.current.onError(e);
    } else {
      Alert.alert('Error', JSON.stringify(e, null, 2));
    }
  };

  const handleGenerateHash = async (e: HashGenerateEvent) => {
    console.log('Generate Hash Called');
    console.log('Hash Name:', e.hashName);
    console.log('Hash String:', e.hashString);
    console.log('Post Salt:', e.postSalt);

    try {
      const payload: any = {
        hashName: e.hashName,
        hashString: e.hashString,
      };

      if (e.postSalt && e.postSalt.trim() !== '') {
        payload.postSalt = e.postSalt;
      }

      console.log('Sending to backend:', payload);

      const response = await axios.post(
        `${API_BASE_URL}/payment/payu/hash/gateway`,
        payload,
      );

      console.log('Hash Response:', response.data);

      const hashValue = response.data[e.hashName];

      if (!hashValue) {
        console.error('Hash not found in response:', response.data);
        Alert.alert('Error', 'Invalid hash response from server');
        return;
      }

      const result = { [e.hashName]: hashValue };

      console.log('Sending hash back to SDK:', result);
      PayUBizSdk.hashGenerated(result);
    } catch (error: any) {
      console.error('Hash generation error:', error);
      console.error('Error details:', error.response?.data);
      Alert.alert('Error', `Failed to generate hash: ${error.message}`);
    }
  };

  const initiatePayment = async (
    paymentData: PaymentData,
    callbacks?: PaymentCallbacks,
  ): Promise<void> => {
    callbacksRef.current = callbacks || {};

    const {
      amount,
      firstName,
      email,
      phone,
      productInfo,
      gateway,
      refId,
      appReferenceId,
      webhook,
    } = paymentData;

    if (!email?.trim() || !phone?.trim() || !firstName?.trim()) {
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }

    if (!amount || parseFloat(amount) <= 0) {
      Alert.alert('Error', 'Please enter a valid amount');
      return;
    }

    setLoading(true);

    try {
      const initiatePayload = {
        amount: Number(amount),
        productInfo: productInfo,
        firstname: firstName,
        email: email,
        phone: phone,
        appReferenceId: appReferenceId,
        gateway: gateway,
        surl: 'https://cbjs.payu.in/sdk/success',
        furl: 'https://cbjs.payu.in/sdk/failure',
        refId: refId,
        clientId: ['oneticket'],
        webhook: webhook,
      };
      console.log('initiatePayload', initiatePayload);
      const response = await axios.post(
        `${API_BASE_URL}/payment/payu/initiate`,
        initiatePayload,
      );

      console.log(response.data.data.paymentConfig);
      const paymentObject = {
        payUPaymentParams: response.data.data.paymentConfig,
      };

      console.log('Initiating Payment with params:', paymentObject);
      PayUBizSdk.openCheckoutScreen(paymentObject);
    } catch (error) {
      console.error('Payment initiation error:', error);
      Alert.alert('Error', 'Failed to initiate payment');

      if (callbacksRef.current.onError) {
        callbacksRef.current.onError(error);
      }
    } finally {
      setLoading(false);
    }
  };

  return {
    initiatePayment,
    loading,
  };
};
