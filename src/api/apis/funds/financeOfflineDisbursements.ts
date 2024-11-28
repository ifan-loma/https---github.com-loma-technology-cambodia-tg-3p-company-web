import makeRequest from '../../request';

const PREFIX = '/kkr-merchant-orchestration-center/';

export const findAllFinanciaOfflineDisbursement = makeRequest<Request_API.Disbursement, Request_API.DisbursementSearchParams>({
    url: PREFIX + 'financiaOffline/findAllFinanciaOfflineDisbursement',
    method: 'post',
});
