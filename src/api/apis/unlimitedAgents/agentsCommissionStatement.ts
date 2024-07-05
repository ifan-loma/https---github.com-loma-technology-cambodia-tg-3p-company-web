import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/merchant/';

export const postagentCommissionsStatement = makeRequest({
    url: PREFIX + 'agent/commission/list',
    method: 'post',
});

export const putbatchReleaseCommission = makeRequest({
    url: PREFIX + 'agent/commission/batchRelease',
    method: 'put',
});

export const putcommissionOperation = makeRequest<null, Partial<Request_API.commissionOperationParams>>({
    url: PREFIX + 'agent/commission/operation',
    method: 'put',
});

export const getexportExcelAgentComission = makeRequest<null, Request_API.AgentCommissionsParams>({
    url: PREFIX + 'agent/commission/exportExcel',
    method: 'get',
    isExport: true,
});

export const postagentSubordinateCommissions = makeRequest({
    url: PREFIX + 'agent/commission/subordinate/list',
    method: 'post',
});
