import makeRequest from '@/api/request';

const PREFIX = '/kkr-merchant-orchestration-center/';

//支付商列表-前端使用
export const queryPayerIconList = makeRequest({
    url: PREFIX + 'provider/show/selectAll',
    method: 'post',
});

//支付商配置-新增或修改（前端用）
export const addOrEidtList = makeRequest({
    url: PREFIX + 'provider/show/saveOrUpdate',
    method: 'post',
});

//支付商配置-删除（前端用）
export const deletePayerIcon = (id: number) =>
    makeRequest({
        url: PREFIX + `provider/show/delete/${id}`,
        method: 'post',
    })();
