import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/';

export const payoutChannelList = makeRequest<Request_API.PaymentType, Request_API.PaymentTypeSearchParams>({
    url: PREFIX + 'payout/channel/list',
    method: 'post',
});

export const updatePayoutChannel = makeRequest<null, Request_API.PaymentType>({
    url: PREFIX + 'payout/channel/update',
    method: 'post',
});

export const addPayoutChannel = makeRequest<null, Request_API.PaymentType>({
    url: PREFIX + 'payout/channel/add',
    method: 'post',
});
