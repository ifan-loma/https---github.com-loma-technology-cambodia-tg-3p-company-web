import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/merchant/';

export const queryAgentOverflowGetAll = makeRequest<Request_API.GetAllAgentOverflowListingRes, Request_API.GetAllAgentOverflowListingParams>({
    url: PREFIX + 'agent/overflow/getAll',
    method: 'post',
});

//会员溢出申请审核-》更新锁单状态
export const updateAgentOverflowLocked = makeRequest({
    url: PREFIX + 'agent/overflow/locked/update',
    method: 'post',
});

//会员溢出审核
export const updateAgentOverflowAction = makeRequest({
    url: PREFIX + 'agent/overflow/action/update',
    method: 'post',
});
