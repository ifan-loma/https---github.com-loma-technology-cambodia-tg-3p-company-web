import makeRequest from '@/api/request';

const PREFIX = '/merchant-backend-center/';

//會員銀行卡列表 Member Bank card list
export const queryBank = makeRequest({
    url: PREFIX + 'merchant/member/findBindCardList',
    method: 'get',
});

//取消银行卡绑定
export const cancelBindBank = makeRequest({
    url: PREFIX + 'merchant/member/memberUnBindCard',
    method: 'get',
});
