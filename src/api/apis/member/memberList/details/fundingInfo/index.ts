import makeRequest from '@/api/request';

const PREFIX = '/merchant-backend-center/';

//会员详情-资金信息
export const queryFundingInfo = makeRequest({
    url: PREFIX + 'membershipDetails/fundingInformation',
    method: 'post',
});
