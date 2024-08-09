import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/';

export const postMemberDailyProfitLossPage = makeRequest({
    url: PREFIX + 'report/getMemberDailyProfitLossPage',
    method: 'post',
});
