import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/merchant/';

export const postonlineWithdrawalAccountManagement = makeRequest<
    Request_API.OnlineWithdrawalAccountManagementRes,
    Request_API.OnlineWithdrawalAccountManagementParams
>({
    url: PREFIX + 'financiaOffline/onlineWithdrawalAccountManagement',
    method: 'post',
});

export const postupdateFinanciaOfflineDisbursement = makeRequest<null, Request_API.UpdateFinanciaOfflineDisbursementParams>({
    url: PREFIX + 'financiaOffline/updateFinanciaOfflineDisbursement',
    method: 'post',
});
