import makeRequest from '@/api/request';

const PREFIX = '/merchant-backend-center/';

//分页查询虚拟币钱包地址设置
export const getVirtualCoinWalletList = makeRequest({
    url: PREFIX + 'VirtualCoinWallet/page',
    method: 'post',
});

//新增或者虚拟币钱包地址设置数据
export const updateVirtualCoinWallet = makeRequest({
    url: PREFIX + 'VirtualCoinWallet/addOrUpdate',
    method: 'post',
});

//删除虚拟币钱包地址设置数据
export const deleteVirtualCoinWallet = (id: number) =>
    makeRequest({
        url: PREFIX + `VirtualCoinWallet/delVirtualCoinWallet/${id}`,
        method: 'get',
    })();
