import { useMutation, useQuery } from "@tanstack/react-query"
import { GetAppVersionApiPayload, GetAppVersionApiResponse } from "./types"
import { getAppVersionApi } from "./apis"

// GET APP VERSION
export const useMutateGetAppVersion = (onSuccess: (data: GetAppVersionApiResponse) => void, onError: (data: GetAppVersionApiResponse) => void) => {
    return useMutation({
        mutationFn: (payload: GetAppVersionApiPayload) => getAppVersionApi(payload),
        onSuccess: (data) => {
            if (data.status === 'success') {
                onSuccess(data)
            } else {
                onError(data)
            }
        }
    })
}
