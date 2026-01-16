import {apiCall} from '../../apiCall';
import {getActiveOrdersApiPath, getOrderDetailsApiPath} from '../../apiRoutes';
import { GetOrderDetailsApiPayload, GetOrderDetailsApiResponse } from './types';

export const activeOrderApi = async () => {
  const data = await apiCall('get', `${getActiveOrdersApiPath}`);
  return data;
};

export const getOrderDetailsApi = async (payload: GetOrderDetailsApiPayload): Promise<GetOrderDetailsApiResponse> => {
  const {id} = payload;
  const data = await apiCall<GetOrderDetailsApiResponse>('get', `${getOrderDetailsApiPath}/${id}`);
  return data;
};
