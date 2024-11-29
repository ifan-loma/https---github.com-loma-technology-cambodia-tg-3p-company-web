import makeRequest from '@/api/request';

const PREFIX = '/kkr-merchant-orchestration-center/';

//分页查询虚拟币钱包设置
export const getVirtualCoinList = makeRequest({
    url: PREFIX + 'VirtualCoin/page',
    method: 'get',
});

//新增或者虚拟币设置数据
export const updateVitrtualCoin = makeRequest({
    url: PREFIX + 'VirtualCoin/addOrUpdate',
    method: 'post',
});

//删除虚拟币钱包设置数据
export const deleteVitrtualCoin = (id: number) =>
    makeRequest({
        url: PREFIX + `VirtualCoin/delVirtualCoin/${id}`,
        method: 'post',
    })();
