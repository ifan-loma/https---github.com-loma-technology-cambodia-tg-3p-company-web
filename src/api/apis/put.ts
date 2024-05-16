/*
 * @Author: your name
 * @Date: 2024-03-02 16:15:00
 * @LastEditors: your name
 * @LastEditTime: 2024-03-27 09:12:38
 * @Description:
 * @FilePath: \kk-merchant-web-vue\src\api\apis\put.ts
 */
import makeRequest from '../request';

const METHODS = 'put';
const MERCHANT_PREFIX = 'merchant-backend-center/';
const AGENT_PREFIX = 'merchant-backend-center/';
const BACKEND_PREFIX = 'merchant-backend-center/';
const USER_PREFIX = 'merchant-backend-center/';
// const UAA_PREFIX = '/api-uaa/uaa/';

export const putupdateIP = makeRequest<null, Request_API.saveIPParams>({
    url: MERCHANT_PREFIX + 'merchant/updateWhiteListIp',
    method: METHODS,
});

export const putresetPassword = makeRequest<null, Request_API.ResetPasswordParams>({
    url: USER_PREFIX + 'users/resetPassword',
    method: METHODS,
});

export const putupdateCurrency = makeRequest<null, Partial<Request_API.saveCurrencyParams>>({
    url: BACKEND_PREFIX + 'currency/update',
    method: METHODS,
});
export const putchangePassword = makeRequest<null, Request_API.changePasswordParams>({
    url: USER_PREFIX + 'changePassword',
    method: METHODS,
});

export const putMerchantupdateStatus = makeRequest<null, Request_API.merchantStatusParams>({
    url: BACKEND_PREFIX + 'company/merchant/update/status',
    method: METHODS,
});

export const updateMerchantAnnouncementConfig = ({ params }) =>
    makeRequest<Request_API.merchantAnnouncementConfigSaveParams>({
        url: MERCHANT_PREFIX + 'merchantAnnouncementConfig/updateMerchantAnnouncementConfig/' + params.id,
        method: METHODS,
        params,
    })();

export const updateMerchantAnnouncementConfigStatus = ({ params }) =>
    makeRequest<Request_API.merchantAnnouncementConfigSaveParams>({
        url: MERCHANT_PREFIX + 'merchantAnnouncementConfig/loadingAndUnloadingInterface/' + params.id + '?status=' + params.status,
        method: METHODS,
    })();
