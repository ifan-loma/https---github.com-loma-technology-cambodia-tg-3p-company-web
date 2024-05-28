import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/';

export const depositTabList = makeRequest<Request_API.DepositTab, Request_API.DepositTabSearchParams>({
    url: PREFIX + 'depositTabConfig/list',
    method: 'post',
});

export const updateDepositTabStatus = makeRequest<null, Request_API.DepositTab>({
    url: PREFIX + 'depositTabConfig/editStatus',
    method: 'post',
});

export const updateDepositTab = makeRequest<null, Request_API.DepositTab>({
    url: PREFIX + 'depositTabConfig/edit',
    method: 'post',
});
