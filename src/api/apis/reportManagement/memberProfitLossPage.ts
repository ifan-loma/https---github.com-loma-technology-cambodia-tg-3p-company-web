import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/';

export const postMemberProfitLossPage = makeRequest({
    url: PREFIX + 'report/getMemberProfitLossPage',
    method: 'post',
});

export const exportMemberProfitLossExport = makeRequest({
    url: PREFIX + 'report/getMemberProfitLossExport',
    method: 'post',
    isExport: true,
});
