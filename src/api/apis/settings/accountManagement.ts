import makeRequest from '../../request';

const PREFIX = '/kkr-merchant-orchestration-center/';

export const getfindUsers = makeRequest<Request_API.pageType<Request_API.roleResult[]>, Request_API.roleResultParams>({
    url: PREFIX + 'merchant/users/findMerchantUsers',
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
    url: PREFIX + 'merchant/users/saveOrUpdate',
    method: 'post',
});

export const putresetPassword = makeRequest<null, Request_API.ResetPasswordParams>({
    url: PREFIX + 'users/resetPassword',
    method: 'put',
});

//管理员更改用户密码 - Change User Password
export const changePasswordByAdmin = makeRequest({
    url: PREFIX + 'users/changePasswordByAdmin',
    method: 'put',
});
