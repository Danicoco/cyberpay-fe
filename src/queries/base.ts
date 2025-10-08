/* eslint-disable @typescript-eslint/ban-ts-comment */
import axios, { AxiosError } from "axios";

const http = axios.create({
    baseURL: "http://localhost:5000",
});

export const next = (e: AxiosError) => {
    // @ts-ignore
    throw new Error(e.response?.data?.message || e.message);
}

export default http;