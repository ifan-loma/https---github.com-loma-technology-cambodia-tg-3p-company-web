import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/';

export const postLoginLogs = makeRequest<Request_API.menuResult[]>({
    url: PREFIX + '/merchant/loginLog/list',
    method: 'post',
});
