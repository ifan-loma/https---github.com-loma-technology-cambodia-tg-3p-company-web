import type { AxiosRequestConfig } from 'axios';

interface RequestConfig extends AxiosRequestConfig {
    noNeedTip?: boolean;
    isformurlencoded?: boolean;
    isExport?: boolean;
    encrypt?: boolean;
}
