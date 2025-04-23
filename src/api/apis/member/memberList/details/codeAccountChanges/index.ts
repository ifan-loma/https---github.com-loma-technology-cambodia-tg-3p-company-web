import makeRequest from '@/api/request';

const PREFIX = '/merchant-backend-center/';

//根据会员id查询所需打码量返回集合
export const getUsersRequiredCaptcha = makeRequest({
    url: PREFIX + 'users/requiredCaptcha',
    method: 'post',
});
