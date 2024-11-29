import makeRequest from '../../request';

const PREFIX = '/kkr-merchant-orchestration-center/';

export const postProxyReconciliationPage = makeRequest({
    url: PREFIX + 'report/getProxyReconciliationPage',
    method: 'post',
});

export const exportProxyReconciliationExport = makeRequest({
    url: PREFIX + 'report/getProxyReconciliationExport',
    method: 'post',
    isExport: true,
});
