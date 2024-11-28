import makeRequest from '@/api/request';

const PREFIX = '/kkr-merchant-orchestration-center/';

//会员异常订单列表(分页)
export const findMemebrErrorOrder = makeRequest({
    url: PREFIX + 'merchant/findMemberErrorOrderPage',
    method: 'post',
});

//会员异常订单审批OR拒绝
export const approvalErrorOrder = makeRequest({
    url: PREFIX + 'merchant/approvalErrorOrder',
    method: 'post',
});
