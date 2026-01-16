import { useMutation, useQuery } from "@tanstack/react-query";
import { GetMetroFaresApiPayload } from "./types";
import { getMetroFaresApi } from "./apis";

// GET METRO FARES
export const useFetchGetMetroFares = (payload: GetMetroFaresApiPayload) => {
    return useQuery({
        queryKey: ["getMetroFaresApi", payload],
        queryFn: () => getMetroFaresApi(payload)
    })
}

// GET METRO FARES
export const useMutateGetMetroFares = () => {
    return useMutation({
        mutationFn: (payload: GetMetroFaresApiPayload) => getMetroFaresApi(payload)
    })
}