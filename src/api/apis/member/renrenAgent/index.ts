import makeRequest from '@/api/request';

const PREFIX = '/kkr-merchant-orchestration-center/';

//人人贷分页查询
export const queryRenrendai = makeRequest<Request_API.queryListAgencyPageResult, Request_API.queryListAgencyPageParams>({
    url: PREFIX + 'merchant/report/queryListAgencyPage',
    method: 'post',
});
