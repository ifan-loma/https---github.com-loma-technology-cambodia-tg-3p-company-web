/*
 * @Description:
 * @Author: Disha
 * @Date: 2024-06-10 09:57:52
 * @LastEditors: Disha
 * @LastEditTime: 2024-07-05 17:13:13
 * @FilePath: \kk-merchant-web-vue\src\api\apis\unlimitedAgents\withdrawalsManagement.ts
 */
import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/merchant/';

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
