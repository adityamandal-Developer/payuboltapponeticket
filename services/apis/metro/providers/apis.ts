import { apiCall } from "../../../apiCall";
import { getMetroProvidersApiPath, requestMetroProvidersApiPath } from "../../../apiRoutes";
import { GetMetroProvidersApiPayload, GetMetroProvidersApiResponse, RequestMetroProvidersApiPayload, RequestMetroProvidersApiResponse } from "./types";

// REQUEST METRO PROVIDERS
export const requestMetroProvidersApi = async (payload: RequestMetroProvidersApiPayload): Promise<RequestMetroProvidersApiResponse> => {
    const data = await apiCall<RequestMetroProvidersApiResponse, RequestMetroProvidersApiPayload>("post", `${requestMetroProvidersApiPath}`, payload);
    return data;
}

// GET METRO PROVIDERS
export const getMetroProvidersApi = async (payload: GetMetroProvidersApiPayload): Promise<GetMetroProvidersApiResponse> => {
    const data = await apiCall<GetMetroProvidersApiResponse>("post", `${getMetroProvidersApiPath}`, payload);
    return data;
}