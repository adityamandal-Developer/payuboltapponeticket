import { convertToQueryString } from "../../../../utils/queryString";
import { apiCall } from "../../../apiCall";
import { findNearestStationApiPath, getMetroStationsApiPath } from "../../../apiRoutes";
import { FindNearestStationApiPayload, FindNearestStationApiResponse, GetMetroStationsApiPayload, GetMetroStationsApiResponse } from "./types";

// REQUEST METRO PROVIDERS
export const getMetroStationsApi = async (payload: GetMetroStationsApiPayload): Promise<GetMetroStationsApiResponse> => {
    const data = await apiCall<GetMetroStationsApiResponse>("get", `${getMetroStationsApiPath}?${convertToQueryString(payload)}`);
    return data;
}

// FIND NEAREST STATION
export const findNearestStationApi = async (payload: FindNearestStationApiPayload): Promise<FindNearestStationApiResponse> => {
    const data = await apiCall<FindNearestStationApiResponse, FindNearestStationApiPayload>("post", `${findNearestStationApiPath}`, payload);
    return data;
}


