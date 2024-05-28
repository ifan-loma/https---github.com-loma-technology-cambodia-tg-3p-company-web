import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/';

export const onlineDepositTypeList = makeRequest<Request_API.PaymentType, Request_API.PaymentTypeSearchParams>({
    url: PREFIX + 'onlineDepositTypeManager/list',
    method: 'post',
});

export const changeStatusOfOnlineDepositType = makeRequest<null, Request_API.PaymentType>({
    url: PREFIX + 'onlineDepositTypeManager/editStatus',
    method: 'post',
});

export const saveOrUpdateDepositType = makeRequest<null, Request_API.PaymentType>({
    url: PREFIX + 'onlineDepositTypeManager/edit',
    method: 'post',
});

export const getDepositTabSelectlList = makeRequest<Request_API.DepositTab[]>({
    url: PREFIX + 'depositTabConfig/selectList',
    method: 'post',
});
