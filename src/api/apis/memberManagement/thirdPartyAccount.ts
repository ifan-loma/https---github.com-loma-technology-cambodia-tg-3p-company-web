import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/';

//三方账号查询
export const queryMemberThirdAccountList = makeRequest<any>({
    url: PREFIX + '/merchant/member/third/account/list',
    method: 'post',
});
