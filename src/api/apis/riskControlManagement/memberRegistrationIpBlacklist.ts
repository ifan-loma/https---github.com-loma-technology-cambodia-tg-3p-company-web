import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/';

export const blackListLoginIpList = makeRequest<Request_API.ipBlacklistResult, Request_API.ipParams>({
    url: PREFIX + 'merchant/member/loginIpLists',
    method: 'post',
});

export const deleteIp = (id: number) =>
    makeRequest<{}>({
        url: PREFIX + `merchant/deleteWhiteListIp/${id}`,
        method: 'delete',
    })();

export const createBlackListLoginIp = makeRequest<null, Request_API.saveIPParams>({
    url: PREFIX + 'merchant/member/addLoginBlackListIp',
    method: 'post',
});

export const putupdateIP = makeRequest<null, Request_API.saveIPParams>({
    url: PREFIX + 'merchant/updateWhiteListIp',
    method: 'put',
});
