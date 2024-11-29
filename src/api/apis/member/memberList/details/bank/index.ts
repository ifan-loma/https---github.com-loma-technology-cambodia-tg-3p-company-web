import makeRequest from '@/api/request';

const PREFIX = '/kkr-merchant-orchestration-center/';

//查询会员已经绑定银行卡列表 Query the list of bank cards that members have bound
export const queryBank = makeRequest({
    url: PREFIX + 'merchant/member/findBindCardList',
    method: 'post',
});

//会员解绑银行卡 member un bind bankcard
export const unBindBank = makeRequest({
    url: PREFIX + 'merchant/member/memberUnBindCard',
    method: 'post',
});

//绑定银行卡
export const bindBank = makeRequest({
    url: PREFIX + 'membershipDetails/bindBankcard',
    method: 'post',
});
