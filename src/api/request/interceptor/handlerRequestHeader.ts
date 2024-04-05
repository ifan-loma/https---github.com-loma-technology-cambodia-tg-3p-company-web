import type { RequestConfig } from '~/types/axios';

import { useUserStore, useLangStore } from '@/store';

import { stringify } from '@/utils';

let userStore: ReturnType<typeof useUserStore>;
let langStore: ReturnType<typeof useLangStore>;

const LOGIN_URL = ['/api-uaa/oauth/validate/2FAValidate', '/api-uaa/oauth/validate/prelogin'];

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

            if (LOGIN_URL.includes(config.url as string)) {
                config.params = config.data;
                config.data = null;
            }

            if (config.headers) {
                config.headers.authorization = userStore.getJWT ? `${userStore.getJWT}` : 'basic d2ViQXBwOndlYkFwcA==';
                config.headers.language = langStore.getLanguage;
            }

            if (config.isExport) config.responseType = 'blob';

            return config;
        },
    },
};

export default handlerRequestHeader;
