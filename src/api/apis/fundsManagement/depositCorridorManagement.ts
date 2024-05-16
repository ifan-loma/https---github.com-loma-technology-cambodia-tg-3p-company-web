import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/';

export const depositChannelList = makeRequest<Request_API.PaymentType, Request_API.PaymentTypeSearchParams>({
    url: PREFIX + 'depositChannelManager/list',
    method: 'post',
});

export const editDepositChannelStatus = makeRequest<null, Request_API.PaymentType>({
    url: PREFIX + 'depositChannelManager/editStatus',
    method: 'post',
});

export const saveOrUpdateDepositChannel = makeRequest<null, Request_API.PaymentType>({
    url: PREFIX + 'depositChannelManager/edit',
    method: 'post',
});
