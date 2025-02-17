import makeRequest from '../../request';

const PREFIX = '/kkr-merchant-orchestration-center/';

//商户后台-报表管理-资金报表-综合报表
export const queryComprehensiveReport = makeRequest({
    url: PREFIX + 'report/queryComprehensiveReport',
    method: 'post',
});
