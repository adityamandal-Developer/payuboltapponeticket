import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AllCitiesApiPayload, CurrectCityApiPayload, CurrectCityApiResponse, SelectCityApiPayload, SelectCityApiResponse } from "./types";
import { allCitiesApi, allCityLinesApi, currectCityApi, selectCityApi } from "./apis";
import Toast from "react-native-toast-message";

// ALL CITIES
export const useFetchAllCities = (payload: AllCitiesApiPayload) => {
    return useQuery({
        queryKey: ["allCitiesApi", payload],
        queryFn: () => allCitiesApi(payload)
    })
}

// ALL CITIES
export const useFetchAllCityLines = (payload: AllCitiesApiPayload) => {
    return useQuery({
        queryKey: ["allCityLinesApi", payload],
        queryFn: () => allCityLinesApi(payload)
    })
}

// SELECT CITY
export const useMutateSelectCity = (response: (data: SelectCityApiResponse) => void) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (payload: SelectCityApiPayload) => selectCityApi(payload),
        onSuccess: data => {
            response(data);
            if (data.status === 'success') {
                queryClient.invalidateQueries({ queryKey: ["currectCityApi"] });
                queryClient.invalidateQueries({ queryKey: ["loggedInUserApi"] });
            } else {
                Toast.show({
                    type: "error",
                    text1: data.message
                });
            }
        }
    })
}

// CURRECT CITY
export const useFetchCurrectCity = (payload: CurrectCityApiPayload) => {
    return useQuery({
        queryKey: ["currectCityApi", payload],
        queryFn: () => currectCityApi(payload)
    })
}

export const useMutateCurrectCity = (onSuccess: (data: CurrectCityApiResponse) => void, onError: (data: CurrectCityApiResponse) => void) => {
    return useMutation({
        mutationFn: (payload: CurrectCityApiPayload) => currectCityApi(payload),
        onSuccess: data => {
            if (data.status === 'success') {
                onSuccess(data);
            } else {
                onError(data);
            }
        }
    })
}