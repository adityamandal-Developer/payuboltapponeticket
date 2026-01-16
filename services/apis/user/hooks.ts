import { useMutation, useQueryClient } from "@tanstack/react-query";
import { UpdateUserApiPayload, UpdateUserApiResponse } from "./types";
import Toast from "react-native-toast-message";
import { updateUserApi } from "./apis";

// UPDATE USER
export const useMutateUpdateUser = (response: (data: UpdateUserApiResponse) => void) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (payload: UpdateUserApiPayload) => updateUserApi(payload),
        onSuccess: data => {
            response(data);
            if (data.status === 'success') {
                queryClient.invalidateQueries({ queryKey: ["loggedInUserApi"] });
            }
        }
    })
}