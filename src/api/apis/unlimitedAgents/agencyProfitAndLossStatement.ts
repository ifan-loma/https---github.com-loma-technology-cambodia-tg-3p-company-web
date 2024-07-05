import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/merchant/';

export const postOperationLogs = makeRequest<Request_API.menuResult[]>({
    url: PREFIX + 'operationLog/list',
    method: 'post',
});
