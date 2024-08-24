import makeRequest from '@/api/request';

const PREFIX = '/merchant-backend-center/';

//商家ip白名單 ip white list for merchants
export const postfindWhiteListIps = makeRequest({
    url: PREFIX + 'merchant/ipLists',
    method: 'post',
});

//新增新的白名單ip adding new whitelist ip
export const postSaveIp = makeRequest({
    url: PREFIX + 'merchant/addWhiteListIp',
    method: 'post',
});
