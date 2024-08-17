import makeRequest from '@/api/request';

const PREFIX = '/merchant-backend-center/';

//虛擬幣地址列表 Virtual coin address list
export const queryVirtualCoinList = makeRequest({
    url: PREFIX + 'membershipDetails/virtualCoinList',
    method: 'get',
});
