import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/';

export const postOperationLogs = makeRequest<Request_API.menuResult[]>({
    url: PREFIX + 'operationLog/list',
    method: 'post',
});
