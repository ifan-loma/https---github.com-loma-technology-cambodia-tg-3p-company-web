import makeRequest from '@/api/request';

const PREFIX = '/merchant-backend-center/';

//会员异常订单列表(分页)
export const findMemebrErrorOrder = makeRequest({
    url: PREFIX + 'merchant/findMemberErrorOrderPage',
    method: 'post',
});
