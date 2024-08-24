import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/';

export const postDepositTakePage = makeRequest({
    url: PREFIX + 'report/depositTakePage',
    method: 'post',
});

export const exportDepositTakePageExport = makeRequest({
    url: PREFIX + 'report/depositTakePageExport',
    method: 'post',
    isExport: true,
});
