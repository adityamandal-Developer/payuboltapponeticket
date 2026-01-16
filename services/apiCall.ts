import axios, { AxiosError } from "axios";
// import { getToken } from "../utils/StorageHelper";

export const apiCall = async <R, D = {}>(method: 'get' | 'post' | 'patch' | 'put' | 'delete', url: string, data?: D, showToast: boolean = true): Promise<R> => {
    try {
        // const token = await getToken();
        const response = await axios({
            method,
            url,
            data,
            // headers: {
            //   Authorization: `Bearer ${token}`,  
            // },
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
                    message: "No Response From Server"
                } as R;
            }
        } else {
            return {
                status: 'error',
                message: "No Response From Server"
            } as R;
        }
    }
}