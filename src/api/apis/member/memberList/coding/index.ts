import makeRequest from '@/api/request';

const PREFIX = '/kkr-merchant-orchestration-center/';

//根据打码id清空打码记录
export const clearBettingrecordsrequired = makeRequest({
    url: PREFIX + 'users/emptybettingrecordsrequired',
    method: 'post',
});

//1.增加根据会员id查询所需打码量返回集合
export const queryCodeClearList = makeRequest({
    url: PREFIX + 'users/requiredCaptcha',
    method: 'get',
});

//查询打码量扣减明细
export const getBetAmountDeductionVo = makeRequest({
    url: PREFIX + 'users/getBetAmountDeductionVo',
    method: 'post',
});

//打码类型枚举code
export const getPascalCaseTypeEnum = makeRequest({
    url: PREFIX + 'merchant/member/getPascalCaseTypeEnum',
    method: 'get',
});
