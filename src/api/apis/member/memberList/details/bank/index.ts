import makeRequest from '@/api/request';

const PREFIX = '/merchant-backend-center/';

//會員銀行卡列表 Member Bank card list
export const queryBank = makeRequest({
    url: PREFIX + 'membershipDetails/bankCardList',
    method: 'get',
});
