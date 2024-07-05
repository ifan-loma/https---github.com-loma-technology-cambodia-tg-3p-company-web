import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/merchant/';

export const postgetAgentAccountChangesStatement = makeRequest<
    Request_API.GetAgentAccountChangesStatementParams,
    Request_API.GetAgentAccountChangesStatementRes
>({
    url: PREFIX + 'agent/transaction/getAgentAccountChangesStatement',
    method: 'post',
});

export const getExportAgentAccountChangesStatement = makeRequest<null, Request_API.GetAgentAccountChangesStatementRes>({
    url: PREFIX + 'agent/transaction/exportExcel',
    method: 'get',
    isExport: true,
});
