import makeRequest from '@/api/request';

const PREFIX = '/kkr-merchant-orchestration-center/';

//会员充值记录
export const findMemberRechargeByCo = makeRequest({
    url: PREFIX + 'merchant/findMemberRechargeByCo',
    method: 'post',
});

//会员账变审批OR拒绝
export const approvalMemberChangeAmount = makeRequest({
    url: PREFIX + 'merchant/approvalMemberChangeAmount',
    method: 'post',
});

//充值提现列表修改备注
export const updateRemarks = makeRequest({
    url: PREFIX + 'merchant/updateRemarks',
    method: 'post',
});
