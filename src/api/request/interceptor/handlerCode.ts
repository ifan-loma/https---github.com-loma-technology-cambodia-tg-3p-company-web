import type { AxiosError, AxiosResponse } from 'axios';
import type { RequestConfig } from '~/types/axios';
import type { responseType } from '../index';

import { useUserStore } from '@/store';

import { i18n } from '@/locales';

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
                let filename = '';
                const disposition = response.headers['content-disposition'];

                if (disposition && disposition.includes('attachment')) {
                    const filenameRegex = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/;
                    const matches = disposition.match(filenameRegex);

                    if (matches && matches[1]) {
                        filename = matches[1].replace(/['"]/g, '');
                    }
                }
                console.log('fileName: ', filename);
                const data = response.data;
                response.data = {};
                response.data.datas = data;
                return response;
            }
            const { code, message } = response.data;
            if (code !== 0) {
                const { noNeedTip } = response.config as RequestConfig;
                if (code === 401) {
                    window.$message?.error((i18n.global as any).t('登录失效, 请重新登录'));
                    userStore.logout();
                } else {
                    !noNeedTip && window.$message?.error(message);
                }
                return Promise.reject(message);
            } else {
                return response;
            }
        },
        onFailed: (error: AxiosError<responseType<null>>) => {
            const { message, config, response } = error;
            const { noNeedTip } = config as RequestConfig;
            if (error.response?.status === 401) {
                window.$message?.error((i18n.global as any).t('登录失效, 请重新登录'));
                userStore.logout();
            } else {
                !noNeedTip && window.$message?.error(response?.data.message || message);
            }
            return Promise.reject(error);
        },
    },
};

export default handleCode;
