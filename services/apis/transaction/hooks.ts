import { useInfiniteQuery, useQuery } from "@tanstack/react-query"
import { getAllTransactionsApi, getRecentTransactionsApi } from "./apis"
import { GetAllTransactionsApiPayload, GetRecentTransactionsApiPayload } from "./types"

export const useFetchGetAllTransactions = (payload: Omit<GetAllTransactionsApiPayload, "page" | "limit">) => {
    return useInfiniteQuery({
        queryKey: ["getAllTransactionsApi", payload],
        queryFn: ({ pageParam }) => getAllTransactionsApi({ page: pageParam, limit: 10, ...payload }),
        initialPageParam: 1,
        getNextPageParam: lastPage => {
            if (lastPage.nextPage) {
                return lastPage.nextPage
            }
        }
    })
}

export const useFetchGetRecentTransactions = (payload: Omit<GetRecentTransactionsApiPayload, "page" | "limit">) => {
    return useInfiniteQuery({
        queryKey: ["getRecentTransactionsApi", payload],
        queryFn: ({ pageParam }) => getRecentTransactionsApi({ page: pageParam, limit: 10, ...payload }),
        initialPageParam: 1,
        getNextPageParam: lastPage => {
            if (lastPage.nextPage) {
                return lastPage.nextPage
            }
        }
    })
}