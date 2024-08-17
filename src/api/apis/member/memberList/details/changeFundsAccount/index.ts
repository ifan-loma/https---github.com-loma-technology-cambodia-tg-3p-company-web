import makeRequest from '@/api/request';

const PREFIX = '/merchant-backend-center/';

//會員資金帳戶變動 changes in members funds account
export const queryMemberFundAccountDetails = makeRequest({
    url: PREFIX + 'membershipDetails/memberFundAccountDetails',
    method: 'post',
});
