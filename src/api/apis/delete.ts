import makeRequest from '@/api/request';

const METHODS = 'delete';

const USER_PREFIX = '/api-user/';
const BACK_END_PREFIX = '/api-company-backend/';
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

export const deleteCurrency = makeRequest<{}>({
    url: BACK_END_PREFIX + `currency/delete`,
    method: METHODS,
});
export const deleteSysLanguage = makeRequest<null, any>({
    url: BACK_END_PREFIX + `language/delete`,
    method: METHODS,
});

export const deleteSysMultipleLanguage = makeRequest<null, any>({
    url: BACK_END_PREFIX + `multiple/language/delete`,
    method: METHODS,
});

export const deleteEventActivity = (id: number) =>
    makeRequest({
        url: BACK_END_PREFIX + `activity/eventActivity/${id}`,
        method: METHODS,
    })();

export const deleteSmsChannel = makeRequest<{}>({
    url: BACK_END_PREFIX + `smsChannel/deleteSmsChannel`,
    method: METHODS,
});
