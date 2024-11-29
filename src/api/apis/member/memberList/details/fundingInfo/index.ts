import makeRequest from '@/api/request';

const PREFIX = '/kkr-merchant-orchestration-center/';

//会员详情-资金信息
export const queryFundingInfo = makeRequest({
    url: PREFIX + 'membershipDetails/fundingInformation',
    method: 'get',
});
