import makeRequest from '@/api/request';

const PREFIX = '/kkr-merchant-orchestration-center/';

//会员提现记录
export const findMemberWithdrawalByCo = makeRequest({
    url: PREFIX + 'merchant/findMemberWithdrawalByCo',
    method: 'post',
});

// //会员账变审批OR拒绝
// export const approvalMemberChangeAmount = makeRequest({
//     url: PREFIX + 'merchant/approvalMemberChangeAmount',
//     method: 'post',
// });
