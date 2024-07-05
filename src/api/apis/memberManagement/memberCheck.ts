import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/merchant/';

export const memberCheckByIp = makeRequest<any, Request_API.memberCheckParams>({
    url: PREFIX + 'memberCheck/memberCheckByIp',
    method: 'post',
});

export const memberCheckByBank = makeRequest<any, Request_API.memberCheckParams>({
    url: PREFIX + 'memberCheck/memberCheckByBank',
    method: 'post',
});
