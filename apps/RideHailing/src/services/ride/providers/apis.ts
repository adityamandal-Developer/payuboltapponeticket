
import { apiCall } from "../../apiCall";
import { getRideProvidersApiPath } from "../../apiRoutes";
import { GetRideProvidersApiPayload, GetRideProvidersApiResponse } from "./types";


// GET RIDE PROVIDERS
export const getRideProvidersApi = async (payload: GetRideProvidersApiPayload): Promise<GetRideProvidersApiResponse> => {
    const data = await apiCall<GetRideProvidersApiResponse>("post", `${getRideProvidersApiPath}`, payload);
    return data;
}