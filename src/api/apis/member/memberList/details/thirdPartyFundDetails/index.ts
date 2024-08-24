import makeRequest from '@/api/request';

const PREFIX = '/merchant-backend-center/';

//第三方基金詳情 third-party Fund Details
export const queryThirdFundDetails = makeRequest({
    url: PREFIX + 'membershipDetails/betRecordMemberPage',
    method: 'post',
});
