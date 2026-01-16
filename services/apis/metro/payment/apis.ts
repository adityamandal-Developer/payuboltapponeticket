import { apiCall } from '../../../apiCall';
import {
  createPaymentApiPath,
  errorPaymentApiPath,
  verifyPaymentApiPath,
} from '../../../apiRoutes';
import {
  CreatePaymentApiPayload,
  CreatePaymentApiResponse,
  ErrorPaymentApiPayload,
  ErrorPaymentApiResponse,
  VerifyPaymentApiPayload,
  VerifyPaymentApiResponse,
} from './types';

// CREATE PAYMENT
export const createPaymentApi = async (
  payload: CreatePaymentApiPayload,
): Promise<CreatePaymentApiResponse> => {
  console.log('createPaymentApiPath', createPaymentApiPath);
  const data = await apiCall<CreatePaymentApiResponse, CreatePaymentApiPayload>(
    'post',
    `${createPaymentApiPath}`,
    payload,
  );
  console.log('root data', data);
  return data;
};

// VERIFY PAYMENT
export const verifyPaymentApi = async (
  payload: VerifyPaymentApiPayload,
): Promise<VerifyPaymentApiResponse> => {
  const data = await apiCall<VerifyPaymentApiResponse, VerifyPaymentApiPayload>(
    'post',
    `${verifyPaymentApiPath}`,
    payload,
  );
  return data;
};

// ERROR PAYMENT
export const errorPaymentApi = async (
  payload: ErrorPaymentApiPayload,
): Promise<ErrorPaymentApiResponse> => {
  const data = await apiCall<ErrorPaymentApiResponse, ErrorPaymentApiPayload>(
    'post',
    `${errorPaymentApiPath}`,
    payload,
  );
  return data;
};
