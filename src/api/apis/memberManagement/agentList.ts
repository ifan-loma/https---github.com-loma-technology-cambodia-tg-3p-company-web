import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/merchant';

//人人贷分页查询
export const queryRenrendai = makeRequest<Request_API.queryListAgencyPageResult, Request_API.queryListAgencyPageParams>({
    url: PREFIX + '/report/queryListAgencyPage',
    method: 'post',
});
