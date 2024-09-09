import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/';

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

//查询商户游戏场馆(根据游戏编码去重) Query the list of merchant game venues (remove duplicates based on game codes)
export const queryGameVenueCode = makeRequest({
    url: PREFIX + 'merchantGameVenues/findMerchantGameVenueRemoveDuplicatesList',
    method: 'post',
});
