import { apiCall } from "../../apiCall";
import { rideCancelApiPath, rideStatusApiPath } from "../../apiRoutes";
import { RideCancelApiPayload, RideStatusApiPayload, RideStatusApiResponse } from "./types";

// STATUS RIDE CALL
export const rideStatusApi = async (payload: RideStatusApiPayload): Promise<RideStatusApiResponse> => {
  const data = await apiCall<RideStatusApiResponse>("post", `${rideStatusApiPath}`, payload);
  return data;
};

export const rideCancelApi = async (payload: RideCancelApiPayload): Promise<RideStatusApiResponse> => {
  const data = await apiCall<RideStatusApiResponse>("post", `${rideCancelApiPath}`, payload);
  return data;
};

