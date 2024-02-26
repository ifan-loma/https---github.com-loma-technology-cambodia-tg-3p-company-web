import type { AxiosError, AxiosResponse } from 'axios';
import type { RequestConfig } from '~/types/axios';

import axios from 'axios';

import { setupIterceptor } from './interceptor';

const instance = axios.create({
    baseURL: window.BASE_URL,
    timeout: 30000,
    headers: {
        'Cache-Control': 'no-cache',
    },
});

setupIterceptor(instance);

export interface responseType<T> {
    code: number;
    datas: T;
    message: string;
}

interface MakeRequest {
    <Payload = any>(config: RequestConfig): (requestConfig?: Partial<RequestConfig>) => Promise<responseType<Payload>>;
    <Payload, params>(config: RequestConfig): (
        requestConfig: Partial<Omit<RequestConfig, 'params'>> & { params: params },
    ) => Promise<responseType<Payload>>;
}

const makeRequest: MakeRequest = <T>(config: RequestConfig) => {
    return async (requestConfig?: Partial<RequestConfig>) => {
        const mergedConfig: RequestConfig = {
            ...config,
            ...requestConfig,
            headers: {
                ...config.headers,
                ...requestConfig?.headers,
            },
        };
        try {
            const response: AxiosResponse = await instance.request(mergedConfig);
            const { code, datas, message } = response.data as responseType<T>;
            return { code, datas: datas as T, message };
        } catch (error) {
            return Promise.reject(error as AxiosError);
        }
    };
};

export default makeRequest;
