import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/';

//分页查询代理提现记录
export const queryFindAllFinancialWithdrawalDisbursement = makeRequest({
    url: PREFIX + 'financiaOffline/findAllFinancialWithdrawalDisbursement',
    method: 'post',
});

//代理提现管理-》解/锁单
export const updateAgentWithdrawalLock = makeRequest({
    url: PREFIX + 'financiaOffline/lockOrUnlockWithdrawalOrders',
    method: 'post',
});

//代理提现管理-审核
export const updateAgentWithdrawalAudit = makeRequest({
    url: PREFIX + 'financiaOffline/approveOrRejectWithdrawalOrders',
    method: 'post',
});
