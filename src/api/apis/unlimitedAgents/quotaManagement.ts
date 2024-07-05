/*
 * @Description:
 * @Author: Disha
 * @Date: 2024-06-10 09:57:52
 * @LastEditors: Disha
 * @LastEditTime: 2024-07-05 17:13:37
 * @FilePath: \kk-merchant-web-vue\src\api\apis\unlimitedAgents\quotaManagement.ts
 */
import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/merchant/';

export const postgetAllQuota = makeRequest<Request_API.GetAllQuotaRes, Request_API.GetAllQuotaParams>({
    url: PREFIX + 'agent/quota/getAllQuota',
    method: 'post',
});

export const putupdateQuotaManagementPage = makeRequest<null, Partial<Request_API.GetAllQuotaRes>>({
    url: PREFIX + 'agent/quota/updateDepositRatioAndAmount',
    method: 'put',
});
