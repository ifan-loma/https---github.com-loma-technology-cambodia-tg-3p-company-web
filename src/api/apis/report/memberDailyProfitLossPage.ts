import makeRequest from '../../request';

const PREFIX = '/kkr-merchant-orchestration-center/';

export const postMemberDailyProfitLossPage = makeRequest({
    url: PREFIX + 'report/getMemberDailyProfitLossPage',
    method: 'post',
});

export const exportMemberDailyProfitLossExport = makeRequest({
    url: PREFIX + 'report/getMemberDailyProfitLossExport',
    method: 'post',
    isExport: true,
});
