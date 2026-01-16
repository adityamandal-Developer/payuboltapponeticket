import { convertToQueryString } from "../../../utils/queryString";
import { apiCall } from "../../apiCall";
import { allCitiesApiPath, allCityLinesApiPath, currectCityApiPath, selectCityApiPath } from "../../apiRoutes";
import { AllCitiesApiPayload, AllCitiesApiResponse, AllCityLinesApiPayload, AllCityLinesApiResponse, CurrectCityApiPayload, CurrectCityApiResponse, SelectCityApiPayload, SelectCityApiResponse } from "./types";

// ALL CITIES
export const allCitiesApi = async (payload: AllCitiesApiPayload): Promise<AllCitiesApiResponse> => {
    const data = await apiCall<AllCitiesApiResponse>("get", `${allCitiesApiPath}?${convertToQueryString(payload)}`);
    return data;
}

// ALL CITY LINES
export const allCityLinesApi = async (payload: AllCityLinesApiPayload): Promise<AllCityLinesApiResponse> => {
    const data = await apiCall<AllCityLinesApiResponse>("get", `${allCityLinesApiPath}?${convertToQueryString(payload)}`);
    return data;
}

// SELECT CITY
export const selectCityApi = async (payload: SelectCityApiPayload): Promise<SelectCityApiResponse> => {
    const data = await apiCall<SelectCityApiResponse, SelectCityApiPayload>("post", `${selectCityApiPath}`, payload);
    return data;
}

// CURRECT CITY
export const currectCityApi = async (payload: CurrectCityApiPayload): Promise<CurrectCityApiResponse> => {
    const data = await apiCall<CurrectCityApiResponse>("post", `${currectCityApiPath}`, payload);
    return data;
}