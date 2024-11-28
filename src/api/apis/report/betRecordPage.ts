import makeRequest from '../../request';

const PREFIX = '/kkr-merchant-orchestration-center/';

//报表管理-投注记录
export const postBetRecordPage = makeRequest({
    url: PREFIX + 'report/betRecordPage',
    method: 'post',
});

export const exportBetRecordReportExport = makeRequest({
    url: PREFIX + 'report/betRecordReportExport',
    method: 'post',
    isExport: true,
});
