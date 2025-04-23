import makeRequest from '@/api/request';

const PREFIX = '/merchant-backend-center/';

//财务出款
export const findMemberPaymentOutByCo = makeRequest({
    url: PREFIX + 'merchant/findMemberPaymentOutByCo',
    method: 'post',
});
