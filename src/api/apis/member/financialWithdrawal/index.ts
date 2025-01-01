import makeRequest from '@/api/request';

const PREFIX = '/kkr-merchant-orchestration-center/';

//财务出款
export const findMemberPaymentOutByCo = makeRequest({
    url: PREFIX + 'merchant/findMemberPaymentOutByCo',
    method: 'post',
});
