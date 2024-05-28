import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/';

export const postfindWhiteListIps = makeRequest<Request_API.ipBlacklistResult, Request_API.ipParams>({
    url: PREFIX + 'merchant/ipLists',
    method: 'post',
});

export const postSaveIp = makeRequest<null, Request_API.saveIPParams>({
    url: PREFIX + 'merchant/addWhiteListIp',
    method: 'post',
});
