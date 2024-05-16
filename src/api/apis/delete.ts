import makeRequest from '@/api/request';

const METHODS = 'delete';
const USER_PREFIX = 'merchant-backend-center/';
const MERCHANT_PREFIX = 'merchant-backend-center/';

export const deleteRoleById = (id: number) =>
    makeRequest({
        url: USER_PREFIX + `roles/${id}`,
        method: METHODS,
    })();

export const deleteMenu = (id: number) =>
    makeRequest({
        url: USER_PREFIX + `menus/${id}`,
        method: METHODS,
    })();

export const deleteIp = (id: number) =>
    makeRequest<{}>({
        url: MERCHANT_PREFIX + `merchant/deleteWhiteListIp/${id}`,
        method: METHODS,
    })();

export const deleteEventActivity = (id: number) =>
    makeRequest({
        url: MERCHANT_PREFIX + `merchant/deleteWhiteListIp/${id}`,
        method: METHODS,
    })();

export const deleteMerchantAnnouncementConfig = (id: number) =>
    makeRequest<{}>({
        url: MERCHANT_PREFIX + `merchantAnnouncementConfig/deleteMerchantAnnouncementConfig/${id}`,
        method: METHODS,
    })();
