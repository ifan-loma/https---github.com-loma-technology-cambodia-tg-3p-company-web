import makeRequest from '../../request';

const PREFIX = '/kkr-merchant-orchestration-center/';

//会员在线充值记录
export const memberOnlineRechargeRecord = makeRequest({
    url: PREFIX + 'merchant/findMemberRechargeOnlineByCo',
    method: 'post',
});
