import { delay } from "../../../utils/delayApis";
import { convertToQueryString } from "../../../utils/queryString";
import { apiCall } from "../../apiCall";
import { getAllTransactionsApiPath, getRecentTransactionsApiPath } from "../../apiRoutes";
import { GetAllTransactionsApiPayload, GetAllTransactionsApiResponse, GetRecentTransactionsApiPayload, GetRecentTransactionsApiResponse } from "./types";

// GET ALL TRANSACTIONS
export const getAllTransactionsApi = async (payload: GetAllTransactionsApiPayload): Promise<GetAllTransactionsApiResponse> => {
    const data = await apiCall<GetAllTransactionsApiResponse, GetAllTransactionsApiPayload>("get", `${getAllTransactionsApiPath}?${convertToQueryString(payload)}`);
    return data;
}

// GET RECENT TRANSACTIONS
export const getRecentTransactionsApi = async (payload: GetRecentTransactionsApiPayload): Promise<GetRecentTransactionsApiResponse> => {
    const data = await apiCall<GetRecentTransactionsApiResponse, GetRecentTransactionsApiPayload>("get", `${getRecentTransactionsApiPath}?${convertToQueryString(payload)}`);
    return data;
}