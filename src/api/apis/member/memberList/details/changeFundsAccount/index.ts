import makeRequest from '@/api/request';

const PREFIX = '/kkr-merchant-orchestration-center/';

//会员账变列表
export const queryMemberFundAccountDetails = makeRequest({
    url: PREFIX + 'merchant/findMemberRechargeRecordsByCo',
    method: 'post',
});

//返回会员账变类型列表
export const queryAmountChangeTypeList = makeRequest({
    url: PREFIX + 'merchant/findAmountChangeTypeList',
    method: 'post',
});
