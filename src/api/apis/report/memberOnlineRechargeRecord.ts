import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/';

//会员在线充值记录
export const memberOnlineRechargeRecord = makeRequest({
    url: PREFIX + 'merchant/findMemberRechargeOnlineByCo',
    method: 'post',
});
