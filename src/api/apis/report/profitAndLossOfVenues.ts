import makeRequest from '../../request';

const PREFIX = '/kkr-merchant-orchestration-center/';

export const postVenueProfitLossReport = makeRequest({
    url: PREFIX + 'report/venueProfitLossReport',
    method: 'post',
});

export const exportVenueProfitLossReport = makeRequest({
    url: PREFIX + 'report/venueProfitLossReport/export',
    method: 'post',
    isExport: true,
});
