import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/';

export const postActivityReportPage = makeRequest({
    url: PREFIX + 'report/getActivityReportPage',
    method: 'post',
});

export const exportActivityReportExport = makeRequest({
    url: PREFIX + 'report/getActivityReportExport',
    method: 'post',
    isExport: true,
});
