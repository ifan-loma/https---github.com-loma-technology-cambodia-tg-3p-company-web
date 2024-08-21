/*
 * @Author: your name
 * @Date: 2024-05-28 10:18:58
 * @LastEditors: your name
 * @LastEditTime: 2024-05-28 11:37:01
 * @Description:
 * @FilePath: \kk-merchant-web-vue\src\api\apis\memberManagement\vipConfig.ts
 */
import makeRequest from '../../../request';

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

/**
 * VIP更新单项配置数据
 */
export const vipManagementConfigPut = makeRequest<Request_API.configurations[]>({
    url: PREFIX + 'merchant/vip/management/configuration',
    method: 'put',
});
