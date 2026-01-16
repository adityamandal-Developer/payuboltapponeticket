import { convertToQueryString } from "../../../utils/queryString";
import { apiCall } from "../../apiCall";
import { getAllFaqsApiPath, getFaqCategoriesApiPath } from "../../apiRoutes";
import { GetAllFaqsApiPayload, GetAllFaqsApiResponse, GetFaqCategoriesApiPayload, GetFaqCategoriesApiResponse } from "./types";

// GET FAQS CATEGORIES
export const getFaqCategoriesApi = async (payload: GetFaqCategoriesApiPayload): Promise<GetFaqCategoriesApiResponse> => {
    const data = await apiCall<GetFaqCategoriesApiResponse, GetFaqCategoriesApiPayload>("get", `${getFaqCategoriesApiPath}?${convertToQueryString(payload)}`);
    return data;
};

// GET ALL FAQS
export const getAllFaqsApi = async (payload: GetAllFaqsApiPayload): Promise<GetAllFaqsApiResponse> => {
    const data = await apiCall<GetAllFaqsApiResponse, GetAllFaqsApiPayload>("get", `${getAllFaqsApiPath}?${convertToQueryString(payload)}`);
    return data;
};