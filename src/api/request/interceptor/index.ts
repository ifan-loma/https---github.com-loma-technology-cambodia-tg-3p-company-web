import type { AxiosInstance } from 'axios';

import handleCode from './handlerCode';
import handlerRequestHeader from './handlerRequestHeader';

export function setupIterceptor(instance: AxiosInstance) {
    // 设置请求头
    instance.interceptors.request.use(handlerRequestHeader.request.onFulfilled as any, undefined);
    // 处理返回的code
    instance.interceptors.request.use(handleCode.request.onFulfilled as any, handleCode.request.onFailed);
    instance.interceptors.response.use(handleCode.response.onFulfilled as any, handleCode.response.onFailed);
}
