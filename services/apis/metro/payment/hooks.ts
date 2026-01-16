import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  CreatePaymentApiPayload,
  CreatePaymentApiResponse,
  ErrorPaymentApiPayload,
  ErrorPaymentApiResponse,
  VerifyPaymentApiPayload,
  VerifyPaymentApiResponse,
} from './types';
import { createPaymentApi, errorPaymentApi, verifyPaymentApi } from './apis';
import Toast from 'react-native-toast-message';

// CREATE PAYMENT API
export const useMutateCreatePayment = (
  response: (data: CreatePaymentApiResponse) => void,
) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreatePaymentApiPayload) => createPaymentApi(payload),
    onSuccess: data => {
      console.log('data --->', data);
      response(data);
      if (data.status === 'success') {
        queryClient.invalidateQueries({ queryKey: [''] });
      } else {
        Toast.show({
          type: 'error',
          text1: data.message || 'Error Creating Payment.',
        });
      }
    },
  });
};

// VERIFY PAYMENT API
export const useMutateVerifyPayment = (
  response: (data: VerifyPaymentApiResponse) => void,
) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: VerifyPaymentApiPayload) => verifyPaymentApi(payload),
    onSuccess: data => {
      response(data);
      if (data.status === 'success') {
        queryClient.invalidateQueries({ queryKey: [''] });
      } else {
        Toast.show({
          type: 'error',
          text1: data.message || 'Error Verifing payment.',
        });
      }
    },
  });
};

// ERROR PAYMENT API
export const useMutateErrorPayment = (
  response: (data: ErrorPaymentApiResponse) => void,
) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: ErrorPaymentApiPayload) => errorPaymentApi(payload),
    onSuccess: data => {
      response(data);
      if (data.status === 'success') {
        Toast.show({
          type: 'error',
          text1: 'Payment Failed.',
        });
        queryClient.invalidateQueries({ queryKey: [''] });
      } else {
        Toast.show({
          type: 'error',
          text1: 'Payment Failed.',
        });
      }
    },
  });
};
