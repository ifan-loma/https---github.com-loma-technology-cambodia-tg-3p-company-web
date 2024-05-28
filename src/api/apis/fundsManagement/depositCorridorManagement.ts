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

export const getPaymentChannelSelectList = makeRequest<Request_API.PaymentType[]>({
    url: PREFIX + 'incoming/channel/channelList',
    method: 'post',
});

export const getDepositChannelSelectList = makeRequest<Request_API.PaymentType[]>({
    url: PREFIX + 'depositChannelManager/selectList',
    method: 'post',
});

export const getPayerSelectlList = makeRequest<Request_API.Payer[]>({
    url: PREFIX + 'payerManager/selectList',
    method: 'post',
});

export const getPaymentTypeSelectlList = makeRequest<Request_API.Payer[]>({
    url: PREFIX + 'paymentProvider/paymentProviderSelectList',
    method: 'post',
});

export const getCurrencySelectList = makeRequest<Request_API.allCurrenciesRes[]>({
    url: PREFIX + 'currency/currencySelectList',
    method: 'post',
});

export const getDepositTypeSelectlList = makeRequest<Request_API.PaymentType[]>({
    url: PREFIX + 'onlineDepositTypeManager/selectList',
    method: 'post',
});
