import { useInfiniteQuery } from "@tanstack/react-query"
import { GetNotificationsApiPayload } from "./types"
import { getNotificationsApi } from "./apis"

export const useGetNotifications = (payload: Omit<GetNotificationsApiPayload, "page" | "limit">) => {
    return useInfiniteQuery({
        queryKey: ["getNotificationsApi", payload],
        queryFn: ({ pageParam }) => getNotificationsApi({ page: pageParam, limit: 10, ...payload }),
        initialPageParam: 1,
        getNextPageParam: lastPage => {
            if (lastPage.nextPage) {
                return lastPage.nextPage
            }
        }
    })
}