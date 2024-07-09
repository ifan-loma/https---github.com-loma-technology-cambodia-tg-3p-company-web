import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/';

export const postgetAllQuota = makeRequest<Request_API.GetAllQuotaRes, Request_API.GetAllQuotaParams>({
    url: PREFIX + 'agent/quota/getAllQuota',
    method: 'post',
});

export const putupdateQuotaManagementPage = makeRequest<null, Partial<Request_API.GetAllQuotaRes>>({
    url: PREFIX + 'agent/quota/updateDepositRatioAndAmount',
    method: 'put',
});
