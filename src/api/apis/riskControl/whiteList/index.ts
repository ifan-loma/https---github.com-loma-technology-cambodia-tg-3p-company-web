import makeRequest from '@/api/request';

const PREFIX = '/kkr-merchant-orchestration-center/';

//商家ip白名單 ip white list for merchants
export const queryWhiteList = makeRequest({
    url: PREFIX + 'merchant/ipLists',
    method: 'post',
});

//新增新的白名單ip adding new whitelist ip
export const updateWhiteList = makeRequest({
    url: PREFIX + 'merchant/addWhiteListIp',
    method: 'post',
});

export const updateWhiteListIp = makeRequest({
    url: PREFIX + 'merchant/WhiteListIp/saveOrUpdate',
    method: 'post',
});

//删除白名单 - delete IP whitelist
export const deleteWhiteList = (id: number) =>
    makeRequest({
        url: PREFIX + `merchant/deleteWhiteListIp/${id}`,
        method: 'delete',
    })();
