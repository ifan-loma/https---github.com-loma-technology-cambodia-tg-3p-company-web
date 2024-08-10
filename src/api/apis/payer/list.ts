/*
 * @Author: your name
 * @Date: 2024-05-28 10:18:58
 * @LastEditors: your name
 * @LastEditTime: 2024-08-09 11:59:23
 * @Description:
 * @FilePath: \kk-merchant-web-vue\src\api\apis\payer\list.ts
 */
import makeRequest from '@/api/request';

const PREFIX = '/merchant-backend-center/';

//range-商户支付商分页列表 Merchant payment provider paginated list
export const payerList = makeRequest({
    url: PREFIX + 'paymentProvider/provider/page',
    method: 'post',
});

//range-支付通道-启用-禁用 Payment channel - enable-disable
export const updatePayChannel = makeRequest({
    url: PREFIX + 'paymentProvider/saveOrUpdate',
    method: 'post',
});

export const updatePayerStatus = makeRequest({
    url: PREFIX + 'merchant/online/paymentType/update',
    method: 'post',
});
