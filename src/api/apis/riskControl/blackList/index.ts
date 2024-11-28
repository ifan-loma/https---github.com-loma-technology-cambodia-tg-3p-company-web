import makeRequest from '@/api/request';

const PREFIX = '/kkr-merchant-orchestration-center/';

//商家ip白名單 ip white list for merchants
export const queryBlackList = makeRequest({
    url: PREFIX + 'merchant/member/registrationIpLists',
    method: 'get',
});

//商户删除黑名单 ip api delete whitelist ip
export const deletelackList = (id: number) => {
    return makeRequest({
        url: PREFIX + `merchant/deleteWhiteListIp/${id}`,
        method: 'delete',
    })();
};

//商户新增黑名单ip
export const addBlackList = makeRequest({
    url: PREFIX + 'merchant/member/addRegistrationBlackListIp',
    method: 'post',
});

//商户修改黑名单ip updating existing ip
export const updateBlackList = makeRequest({
    url: PREFIX + 'merchant/updateWhiteListIp',
    method: 'put',
});
