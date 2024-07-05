import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/';

//代理中心-》三层代理-》操作记录
export const queryMerchantAgentOperationList = makeRequest({
    url: PREFIX + 'agent/operationList',
    method: 'post',
});
