import makeRequest from '@/api/request';

const PREFIX = '/kkr-merchant-orchestration-center/';

//虛擬幣地址列表 Virtual coin address list
export const queryVirtualCoinList = makeRequest({
    url: PREFIX + 'merchant/member/virtualCoinList',
    method: 'POST',
});

//会员解绑虚拟币地址 member unbind virtual coin address
export const unbindVirtual = makeRequest({
    url: PREFIX + 'merchant/member/unbind/virtual',
    method: 'get',
});
