import makeRequest from '@/api/request';

const METHODS = 'delete';
const MERCHANT_PREFIX = 'merchant-backend-center/';
const USER_PREFIX = '/api-user/';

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
    makeRequest({
        url: MERCHANT_PREFIX + `merchant/deleteWhiteListIp/${id}`,
        method: METHODS,
    })();
