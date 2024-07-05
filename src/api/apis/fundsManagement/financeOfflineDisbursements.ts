import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/merchant/';

export const findAllFinanciaOfflineDisbursement = makeRequest<Request_API.Disbursement, Request_API.DisbursementSearchParams>({
    url: PREFIX + 'financiaOffline/findAllFinanciaOfflineDisbursement',
    method: 'post',
});
