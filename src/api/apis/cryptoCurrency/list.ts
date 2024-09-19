import makeRequest from '@/api/request';

const PREFIX = '/merchant-backend-center/';

//分页查询虚拟币钱包设置
export const getVirtualCoinList = makeRequest({
    url: PREFIX + 'VirtualCoin/page',
    method: 'post',
});

//新增或者编辑虚拟币钱包设置数据
export const updateVitrtualCoin = makeRequest({
    url: PREFIX + 'VirtualCoin/addOrUpdate',
    method: 'post',
});

//删除虚拟币钱包设置数据
export const deleteVitrtualCoin = (id: number) =>
    makeRequest({
        url: PREFIX + `VirtualCoin/delVirtualCoin/${id}`,
        method: 'get',
    })();
