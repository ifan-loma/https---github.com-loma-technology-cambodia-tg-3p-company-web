import makeRequest from '../../request';

const PREFIX = '/kkr-merchant-orchestration-center/';

export const postqueryAbnormalRecords = makeRequest<Request_API.pageType<Request_API.Game[]>>({
    url: PREFIX + 'gameBetAbnormalRecord/queryListPage',
    method: 'post',
});

export const postauditOrderById = makeRequest<null, Request_API.updateAuditOrderByIdParams>({
    url: PREFIX + 'gameBetAbnormalRecord/auditOrderById',
    method: 'post',
});
