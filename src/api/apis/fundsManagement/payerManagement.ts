import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/';

export const payerList = makeRequest<Request_API.Payer, Request_API.PayerSearchParams>({
    url: PREFIX + 'payerManager/list',
    method: 'post',
});

export const updatePayerStatus = makeRequest<null, Request_API.Payer>({
    url: PREFIX + 'payerManager/edit',
    method: 'post',
});
