import axios from "axios";

export const post = (url: string, formData: FormData) => {
    return axios.post(`${process.env.NEXT_PUBLIC_SERVER_API_URL}${url}`, formData)
        .then(res => {
            return {
                success: true,
                data: res?.data
            };
        })
        .catch(e => {
            return {
                success: false,
                error: e?.response?.data || e.message,
            };
        });
}

export const get = (url: string) => {
    return axios.get(`${process.env.NEXT_PUBLIC_SERVER_API_URL}${url}`)
        .then(res => {
            return {
                success: true,
                data: res?.data
            };
        })
        .catch(e => {
            return {
                success: false,
                data: undefined,
                error: e?.response?.data || e.message,
            };
        })
}