import makeRequest from '../../request';

const PREFIX = '/kkr-merchant-orchestration-center/';

export const depositTabList = makeRequest<any, Request_API.DepositTabSearchParams>({
    url: PREFIX + 'depositTabConfig/list',
    method: 'post',
});

export const updateDepositTabStatus = makeRequest<any, any>({
    url: PREFIX + 'depositTabConfig/editStatus',
    method: 'post',
});

export const updateDepositTab = makeRequest<null, Request_API.DepositTab>({
    url: PREFIX + 'depositTabConfig/edit',
    method: 'post',
});
