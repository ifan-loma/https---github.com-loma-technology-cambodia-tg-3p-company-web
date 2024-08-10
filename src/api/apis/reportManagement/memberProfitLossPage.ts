import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/';

export const postMemberProfitLossPage = makeRequest({
    url: PREFIX + 'report/getMemberProfitLossPage',
    method: 'post',
});
