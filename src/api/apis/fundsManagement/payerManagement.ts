/*
 * @Author: your name
 * @Date: 2024-05-28 10:18:58
 * @LastEditors: your name
 * @LastEditTime: 2024-06-01 17:47:16
 * @Description:
 * @FilePath: \kk-merchant-web-vue\src\api\apis\fundsManagement\payerManagement.ts
 */
import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/';

export const payerList = makeRequest<Request_API.Payer, Request_API.PayerSearchParams>({
    url: PREFIX + 'merchant/online/provider/page',
    method: 'post',
});

export const updatePayerStatus = makeRequest<null, any>({
    url: PREFIX + 'payerManager/edit',
    method: 'post',
});
