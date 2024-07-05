/*
 * @Author: your name
 * @Date: 2024-05-28 10:18:58
 * @LastEditors: Disha
 * @LastEditTime: 2024-07-05 16:59:47
 * @Description:
 * @FilePath: \kk-merchant-web-vue\src\api\apis\fundsManagement\payerManagement.ts
 */
import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/merchant';

export const payerList = makeRequest<Request_API.Payer, Request_API.PayerSearchParams>({
    url: PREFIX + '/online/provider/page',
    method: 'post',
});

export const updatePayerStatus = makeRequest<null, any>({
    url: PREFIX + '/online/paymentType/update',
    method: 'post',
});
