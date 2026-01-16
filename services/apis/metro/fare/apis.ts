import { apiCall } from "../../../apiCall";
import { getMetroFaresApiPath } from "../../../apiRoutes";
import { GetMetroFaresApiPayload, GetMetroFaresApiResponse } from "./types";

// get METRO FARE
export const getMetroFaresApi = async (payload: GetMetroFaresApiPayload): Promise<GetMetroFaresApiResponse> => {
    const data = await apiCall<GetMetroFaresApiResponse, GetMetroFaresApiPayload>("post", `${getMetroFaresApiPath}`, payload);
    return data;
}