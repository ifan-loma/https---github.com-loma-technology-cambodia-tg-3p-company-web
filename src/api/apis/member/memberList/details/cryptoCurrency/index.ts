import makeRequest from '@/api/request';

const PREFIX = '/kkr-merchant-orchestration-center/';

//虛擬幣地址列表 Virtual coin address list
export const queryVirtualCoinList = makeRequest({
    url: PREFIX + 'merchant/member/virtualCoinList',
    method: 'POST',
});
