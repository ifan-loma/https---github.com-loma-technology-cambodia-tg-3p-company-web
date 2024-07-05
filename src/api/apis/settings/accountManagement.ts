/*
 * @Description:
 * @Author: Disha
 * @Date: 2024-06-10 09:57:51
 * @LastEditors: Disha
 * @LastEditTime: 2024-07-05 16:58:49
 * @FilePath: \kk-merchant-web-vue\src\api\apis\settings\accountManagement.ts
 */
import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/merchant/';

export const getfindRolesForMerchantId = makeRequest({
    url: PREFIX + 'roles',
    method: 'get',
});

export const getfindUsers = makeRequest<Request_API.roleResult[], Request_API.roleResultParams>({
    url: PREFIX + 'users/findMerchantUsers',
    method: 'get',
});

export const postReset2FA = makeRequest<null, Request_API.towFAStatusParams>({
    url: PREFIX + 'users/reset/2FASetting',
    method: 'post',
});

export const postbatchReset2FA = makeRequest<null, Array<number>>({
    url: PREFIX + 'users/batch/reset/2FASetting',
    method: 'post',
});
export const postbatchturnon2FA = makeRequest<null, Array<number>>({
    url: PREFIX + 'users/batch/set/2FAStatus/1',
    method: 'post',
});

export const postbatchturnoff2FA = makeRequest<null, Array<number>>({
    url: PREFIX + 'users/batch/set/2FAStatus/0',
    method: 'post',
});

export const postTurnonoff2FA = makeRequest<null, Request_API.towFAStatusParams>({
    url: PREFIX + 'users/set/2FAStatus',
    method: 'post',
});

export const postsaveUpdateUser = makeRequest<null, any>({
    url: PREFIX + 'users/saveOrUpdate',
    method: 'post',
});

export const putresetPassword = makeRequest<null, Request_API.ResetPasswordParams>({
    url: PREFIX + 'users/resetPassword',
    method: 'put',
});
