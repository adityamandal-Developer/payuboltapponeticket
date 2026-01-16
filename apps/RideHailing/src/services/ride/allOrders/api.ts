import { convertToQueryString } from "../../../utils/convertToQueryString";
import { apiCall } from "../../apiCall";
import { getOrdersApiPath } from "../../apiRoutes";


export const getOrdersApi = async (payload: any): Promise<any> => {
  const data = await apiCall<any>("get", `${getOrdersApiPath}?${convertToQueryString(payload)}`);
  return data;
};


