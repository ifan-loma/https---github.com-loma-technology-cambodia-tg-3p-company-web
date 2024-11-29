import makeRequest from '@/api/request';

const PREFIX = '/kkr-merchant-orchestration-center/';

// /VIP配置列表API VIP membership
export const getVipManageconfig = makeRequest<Request_API.getVipManageconfigRes>({
    url: PREFIX + 'merchant/vip/management/configuration',
    method: 'get',
});

//VIP更新多项配置数据 VIP updates multiple configuration data
export const updateVipManagementConfig = makeRequest<Request_API.vipManagementConfigPutRes>({
    url: PREFIX + 'merchant/vip/management/configuration',
    method: 'post',
});

//VIP更新单项配置数据 VIP updates single configuration data
export const vipManagementConfigPut = makeRequest<Request_API.configurations[]>({
    url: PREFIX + 'merchant/vip/management/configuration',
    method: 'put',
});

//删除VIP配置数据 VIP deletes a VIP configuration data
export const deleteVipConfig = makeRequest({
    url: PREFIX + 'merchant/vip/management/deleteConfiguration',
    method: 'delete',
});
