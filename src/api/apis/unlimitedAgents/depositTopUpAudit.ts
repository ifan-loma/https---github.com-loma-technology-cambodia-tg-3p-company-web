import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/merchant/';

export const getDepositList = makeRequest<Request_API.GetDepositListParams, Request_API.GetDepositListRes>({
    url: PREFIX + 'agent/deposit/audit/enquiry',
    method: 'get',
});

export const getexportDepositReport = makeRequest<Request_API.GetDepositListParams, null>({
    url: PREFIX + 'agent/deposit/audit/export',
    method: 'get',
    isExport: true,
});

export const postsynchronizeAgentData = makeRequest({
    url: PREFIX + 'agent/deposit/audit/synchronize',
    method: 'post',
});
