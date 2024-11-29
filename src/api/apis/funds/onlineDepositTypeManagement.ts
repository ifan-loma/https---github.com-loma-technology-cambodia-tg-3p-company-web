import makeRequest from '../../request';

const PREFIX = '/kkr-merchant-orchestration-center/';

export const onlineDepositTypeList = makeRequest<Request_API.PaymentType, Request_API.depositTypeQueryParams>({
    url: PREFIX + 'onlineDepositTypeManager/list',
    method: 'post',
});

//修改存款类型状态
export const changeStatusOfOnlineDepositType = makeRequest<null, any>({
    url: PREFIX + 'onlineDepositTypeManager/editStatus',
    method: 'post',
});

//编辑存款类型
export const saveOrUpdateDepositType = makeRequest<null, Request_API.depositEditParams>({
    url: PREFIX + 'onlineDepositTypeManager/edit',
    method: 'post',
});

export const getDepositTabSelectlList = makeRequest<Request_API.DepositTab[]>({
    url: PREFIX + 'depositTabConfig/selectList',
    method: 'post',
});
