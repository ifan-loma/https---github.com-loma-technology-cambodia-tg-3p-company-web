import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/';

export const blackListRegistrationIpLists = makeRequest<Request_API.ipBlacklistResult, Request_API.ipParams>({
    url: PREFIX + 'merchant/member/registrationIpLists',
    method: 'post',
});

export const createBlackListRegistrationIp = makeRequest<null, Request_API.saveIPParams>({
    url: PREFIX + 'merchant/member/addRegistrationBlackListIp',
    method: 'post',
});

export const postOperationLogs = makeRequest<Request_API.menuResult[]>({
    url: PREFIX + 'operationLog/list',
    method: 'post',
});
