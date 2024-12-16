import type { RequestConfig } from '~/types/axios';

import { useLangStore, useUserStore } from '@/store';

import { encryptLargeData, getLocal, stringify } from '@/utils';

let userStore: ReturnType<typeof useUserStore>;
let langStore: ReturnType<typeof useLangStore>;

const handlerRequestHeader = {
    request: {
        onFulfilled: (config: RequestConfig) => {
            if (!userStore) userStore = useUserStore();
            if (!langStore) langStore = useLangStore();

            if (config.method === 'post' || config.method === 'put') {
                if (config.isformurlencoded) {
                    config.data = stringify(config.params as object);
                } else {
                    config.data = config.params;
                }
                config.params = null;
            }

            if (config.encrypt) {
                config.data = {
                    data: encryptLargeData(JSON.stringify(config.data)),
                };
            }

            if (config.headers) {
                config.headers.authorization = userStore.getJWT ? `${userStore.getJWT}` : 'basic d2ViQXBwOndlYkFwcA==';
                config.headers['accept-language'] = langStore.getLanguage || getLocal('language');
                config.headers.Encryption = config.encrypt ? 'Y' : '';
            }
            // if (config.headers?.authorization) {
            //     userStore.openWebSocket(userStore.getJWT);
            // }

            return config;
        },
    },
};

export default handlerRequestHeader;
