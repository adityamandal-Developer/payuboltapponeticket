import { apiCall } from "../../apiCall";
import { rideTrackApiPath } from "../../apiRoutes";
import { RideTrackApiPayload, RideTrackApiResponse } from "./types";


// SELECT RIDE CALL
export const rideTrackApi = async (payload: RideTrackApiPayload): Promise<RideTrackApiResponse> => {
    const data = await apiCall<RideTrackApiResponse, RideTrackApiPayload>("post", `${rideTrackApiPath}`, payload);
    return data;
}