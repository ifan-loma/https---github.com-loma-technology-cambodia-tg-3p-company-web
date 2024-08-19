import makeRequest from '@/api/request';

const PREFIX = '/merchant-backend-center/';

//查询会员已经绑定银行卡列表 Query the list of bank cards that members have bound
export const queryBank = makeRequest({
    url: PREFIX + 'merchant/member/findBindCardList',
    method: 'post',
});

//取消银行卡绑定
export const cancelBindBank = makeRequest({
    url: PREFIX + 'merchant/member/memberUnBindCard',
    method: 'get',
});
