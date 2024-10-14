import makeRequest from '../request';

const PREFIX = '/merchant-backend-center/';

export const getHomeData = makeRequest({
    url: PREFIX + 'homeData',
    method: 'get',
});

//根据语种查询国际化翻译 -- Search for international translations by language
export const getTanslateMessages = makeRequest({
    url: PREFIX + 'merchant/i18nLanguageKey/messages',
    method: 'get',
});

//根据商户查询语言下拉框 Query language drop-down box based on merchant
export const queryLangeageList = makeRequest({
    url: PREFIX + 'language/findLanguageBoxList',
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

//获取当前登陆商户-Get the current logged in merchant
export const queryMerchartInfo = makeRequest({
    url: PREFIX + 'merchant/findLoginMerchant',
    method: 'get',
});
