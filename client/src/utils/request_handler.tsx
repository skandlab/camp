import axios, { AxiosRequestConfig } from "axios";

export const handle_api_call = (config: AxiosRequestConfig) => {
	return axios(config);
};