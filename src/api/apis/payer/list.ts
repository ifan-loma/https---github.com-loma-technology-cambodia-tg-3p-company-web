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
