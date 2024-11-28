import makeRequest from '@/api/request';

const PREFIX = '/kkr-merchant-orchestration-center/';

//range-商户支付商分页列表 Merchant payment provider paginated list
export const queryPayerList = makeRequest({
    url: PREFIX + 'paymentProvider/provider/page',
    method: 'post',
});

//range-支付通道-启用-禁用 Payment channel - enable-disable
export const updatePayChannel = makeRequest({
    url: PREFIX + 'paymentProvider/saveOrUpdate',
    method: 'post',
});

//商户支付商 启用-禁用 - Merchant Payment Provider Enable-Disable
// export const updatePayerStatus = makeRequest({
//     url: PREFIX + 'merchant/online/paymentType/update',
//     method: 'post',
// });

//商户支付商 启用-禁用 - Merchant Payment Provider Enable-Disable
export const updatePayerStatus = makeRequest({
    url: PREFIX + 'merchant/online/status/update',
    method: 'post',
});

//获取商户指定支付商的支付配置信息 - Obtain the payment configuration information of the merchant's designated payment provider
export const queryPayerConfig = makeRequest({
    url: PREFIX + 'getConfig',
    method: 'get',
});

//保存或者修改商户的支付配置 Payment configuration for each merchant
export const savePayerConfig = makeRequest({
    url: PREFIX + 'merchant/payment/provider/save',
    method: 'post',
});

//修改 支付商 - Modify Payment Provider
export const saveMinMaxAmount = makeRequest({
    url: PREFIX + 'provider/minMaxAmount/update',
    method: 'post',
});
