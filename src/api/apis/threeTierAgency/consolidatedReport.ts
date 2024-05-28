import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/';

//代理综合报表列表
export const queryAgentReportDailyList = makeRequest({
    url: PREFIX + 'merchant/agent/report/daily/list',
    method: 'post',
});

//每日结算明细
export const queryDailySettlementDetails = makeRequest({
    url: PREFIX + 'merchant/agent/report/daily/detail',
    method: 'post',
});
