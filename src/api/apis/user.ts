/*
 * @Author: your name
 * @Date: 2024-07-31 14:39:35
 * @LastEditors: your name
 * @LastEditTime: 2024-08-07 14:11:38
 * @Description:
 * @FilePath: \kk-merchant-web-vue\src\api\apis\user.ts
 */
import makeRequest from '../request';

const PREFIX = '/merchant-backend-center/';
const UAA_PREFIX = '/api-uaa/';

export const putchangePassword = makeRequest<null, Request_API.changePasswordParams>({
    url: PREFIX + 'users/changePassword',
    method: 'put',
});

export const getUserMenus = makeRequest<Request_API.pageType<Request_API.menuResult[]>>({
    url: PREFIX + 'menus/current',
    method: 'get',
});

export const getlogOut = makeRequest({
    url: 'api-uaa/oauth/remove/token',
    method: 'get',
});

//手机号列表
export const queryPhoneList = makeRequest({
    url: PREFIX + 'phone/list',
    method: 'get',
});

export const postpreLogin = makeRequest<any, Request_API.loginParams>({
    url: PREFIX + 'auth/login',
    method: 'post',
});

export const post2FALogin = makeRequest<any, Request_API.loginParams>({
    url: UAA_PREFIX + 'oauth/validate/2FAValidate',
    method: 'post',
});

//
export const postfindSysLanguageList = makeRequest<Request_API.languageListVos[]>({
    url: PREFIX + 'merchant/viewLanguage',
    method: 'post',
});

export const postfindBlackListIps = makeRequest<Request_API.ipBlacklistResult, Request_API.ipParams>({
    url: PREFIX + 'merchant/member/registrationIpLists',
    method: 'post',
});
