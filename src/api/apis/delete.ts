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

export const deleteBankChannelSettings = (id: number) =>
    makeRequest<{}>({
        url: MERCHANT_PREFIX + `bankChannelSettings/deleteBankChannelSettings/${id}`,
        method: METHODS,
    })();

export const deleteBankCardManagement = (id: number) =>
    makeRequest<{}>({
        url: MERCHANT_PREFIX + `bankCardManagement/deleteBankCardManagement/${id}`,
        method: METHODS,
    })();
export const deleteMerchantAnnouncementConfig = (id: number) =>
    makeRequest<{}>({
        url: MERCHANT_PREFIX + `merchantAnnouncementConfig/deleteMerchantAnnouncementConfig/${id}`,
        method: METHODS,
    })();
export const deleteAgent = ({ params }) =>
    makeRequest<{}>({
        url: MERCHANT_PREFIX + `agentRelationships/delete?userId=${params.userId}&id=${params.id}`,
        method: METHODS,
    })();
