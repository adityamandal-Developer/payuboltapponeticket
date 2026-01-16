import { useMutation, useQuery } from "@tanstack/react-query";
import { FindNearestStationApiPayload, FindNearestStationApiResponse, GetMetroStationsApiPayload } from "./types";
import { findNearestStationApi, getMetroStationsApi } from "./apis";

// GET METRO STATIONS
export const useFetchGetMetroStations = (payload: GetMetroStationsApiPayload) => {
    return useQuery({
        queryKey: ["getMetroStationsApi", payload],
        queryFn: () => getMetroStationsApi(payload)
    })
}

// FIND NEAREST STATION
export const useMutateFindNearestStation = (onSuccess: (data: FindNearestStationApiResponse) => void, onError: (data: FindNearestStationApiResponse) => void) => {
    return useMutation({
        mutationFn: (payload: FindNearestStationApiPayload) => findNearestStationApi(payload),
        onSuccess: (data) => {
            if (data.status === "success") {
                onSuccess(data)
            } else {
                onError(data)
            }
        },
    })
}


