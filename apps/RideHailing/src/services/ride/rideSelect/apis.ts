import { apiCall } from "../../apiCall";
import { rideSelectApiPath } from "../../apiRoutes";
import { RideSelectApiPayload, RideSelectApiResponse } from "./types";


// SELECT RIDE CALL
export const getRideProvidersApi = async (payload: RideSelectApiPayload): Promise<RideSelectApiResponse> => {
    const data = await apiCall<RideSelectApiResponse>("post", `${rideSelectApiPath}`, payload);
    return data;
}