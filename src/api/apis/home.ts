import makeRequest from '../request';

const PREFIX = '/merchant-backend-center/';

export const getHomeData = makeRequest({
    url: PREFIX + 'homeData',
    method: 'get',
});

// 商户-首页报表统计
export const queryMerchantHomePage = makeRequest<Request_API.homePage, Request_API.homeReportParams>({
    url: PREFIX + 'report/queryMerchantHomePage',
    method: 'post',
});

// 商户-首页数据走势
export const queryMerchantHomeDataTrend = makeRequest<Request_API.homeTrend, Request_API.homeReportParams>({
    url: PREFIX + 'report/queryMerchantHomeDataTrend',
    method: 'post',
});
