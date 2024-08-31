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

//商户支付商 启用-禁用 - Merchant Payment Provider Enable-Disable
export const updatePayerStatus = makeRequest({
    url: PREFIX + 'merchant/online/paymentType/update',
    method: 'post',
});

//获取商户指定支付商的支付配置信息 - Obtain the payment configuration information of the merchant's designated payment provider
