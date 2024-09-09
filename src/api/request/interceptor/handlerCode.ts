import { i18n } from '@/locales';
import { useUserStore } from '@/store';
import type { AxiosError, AxiosResponse } from 'axios';
import { useModal } from 'naive-ui';
import type { RequestConfig } from '~/types/axios';
import type { responseType } from '../index';
type ResponseConfig = Omit<AxiosResponse, 'config'> & { config: RequestConfig };

let userStore: ReturnType<typeof useUserStore>;

const handleCode = {
    request: {
        onFulfilled: (config: RequestConfig) => {
            if (!userStore) {
                userStore = useUserStore();
            }
            return config;
        },
        onFailed: (error: AxiosError) => {
            window.$message?.error(error.message);
            return Promise.reject(error);
        },
    },
    response: {
        onFulfilled: (response: ResponseConfig) => {
            if (response.config.isExport) {
                const data = response.data;
                response.data = {};
                response.data.datas = data;
                return response;
            }
            const { code, message } = response.data;
            if (code !== 0) {
                const { noNeedTip } = response.config as RequestConfig;
                if (code === 401) {
                    if (useModal()) {
                        useModal().destroyAll();
                    }

                    window.$message?.error((i18n.global as any).t('login_expired,'));
                    userStore.logout();
                } else {
                    !noNeedTip && window.$message?.error(message);
                }
                return Promise.reject(message);
            } else {
                return response;
            }
        },
        onFailed: async (error: AxiosError<responseType<null>>) => {
            const { message, config, response } = error;
            const { noNeedTip } = config as RequestConfig;
            if (error.response?.status === 401) {
                if (useModal()) {
                    useModal().destroyAll();
                }

                window.$message?.error((i18n.global as any).t('login_expired,'));
                userStore.logout();
            } else if (error.response?.status === 502) {
                const responseData = response?.data;
                const textData = await new Response(responseData as unknown as Blob).text();
                window.$message?.error(JSON.parse(textData).message || message);
            } else {
                !noNeedTip && window.$message?.error(response?.data.message || message);
            }
            return Promise.reject(error);
        },
    },
};

export default handleCode;
