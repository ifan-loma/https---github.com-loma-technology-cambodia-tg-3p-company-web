import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/';

export const getVipManageconfig = makeRequest<Request_API.getVipManageconfigRes>({
    url: PREFIX + 'merchant/vip/management/configuration',
    method: 'get',
});

/**
 * VIP更新多项配置数据
 */
export const updateVipManagementConfig = makeRequest<Request_API.vipManagementConfigPutRes>({
    url: PREFIX + 'merchant/vip/management/configuration',
    method: 'post',
});

export const vipManagementConfigPut = makeRequest<Request_API.configurations[]>({
    url: PREFIX + 'merchant/vip/management/configuration',
    method: 'put',
});
