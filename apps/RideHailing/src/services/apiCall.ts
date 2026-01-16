import axios, { AxiosError } from "axios";
import { getSavedToken } from "../utils/authStorage";

export const apiCall = async <R, D = {}>(method: 'get' | 'post' | 'patch' | 'put' | 'delete', url: string, data?: D): Promise<R> => {
    try {
        const token = await getSavedToken();

        const response = await axios({
            method,
            url,
            data,
            headers: {
              Authorization: `Bearer ${token}`,  
            },
            withCredentials: true
        })
        return response.data;
    } catch (err) {
        if (err instanceof AxiosError && err.response) {
            if (err.response.data.status === 'success' || err.response.data.status === 'error') {
                return err.response.data;
            } else {
                return {
                    status: 'error',
                    title: 'There is some issue',
                    message: "Uh oh, sorry! No response from nearby riders. Please try again."
                } as R;
            }
        } else {
            return {
                status: 'error',
                title: 'There is some issue',
                message: "Uh oh, sorry! No response from nearby riders. Please try again."
            } as R;
        }
    }
}