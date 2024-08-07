/*
 * @Author: your name
 * @Date: 2024-05-23 16:20:56
 * @LastEditors: your name
 * @LastEditTime: 2024-05-29 19:58:00
 * @Description:
 * @FilePath: \kk-company-web-vue\src\api\apis\merchantPayManagement.ts
 */
import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/';

// 商户出入款通道管理列表
export const getfindAllPaymentChannel = makeRequest<Request_API.pageType<Request_API.FindAllPaymentChannelRes[]>, any>({
    url: PREFIX + 'company/payer/provider/channel/list',
    method: 'POST',
});

// 新增支付商
export const postsaveUpdatePaymentChannel = makeRequest<null, Partial<Request_API.saveUpdatePaymentChannelParams>>({
    url: PREFIX + 'merchant/config',
    method: 'post',
});

// 获取支付商列表
export const getfindAllPayer = makeRequest<Request_API.pageType<Request_API.findAllPayerRes[]>, Request_API.payerParams>({
    url: PREFIX + 'company/payer/provider/page',
    method: 'POST',
});

//获取支付商下拉列表
export const _getpPayerProviderList = makeRequest<any>({
    url: PREFIX + 'company/payer/provider/list',
    method: 'post',
});

//range-获取支付商业务类型下拉列表
export const getBusinessTypeList = makeRequest<any>({
    url: PREFIX + 'company/payer/provider/businessType/selectList/0',
    method: 'get',
});

// range-总控-支付商启用-禁用
export const postupdatePayerStatus = makeRequest<null, Partial<Request_API.statusParams>>({
    url: PREFIX + 'company/payer/provider/updateStatus',
    method: 'post',
});

//range-总控-支付商编辑
export const postPayerProviderEdit = (id: number) => {
    return makeRequest<any>({
        url: PREFIX + `company/payer/provider/edit/${id}`,
        method: 'post',
    })();
};

// 新增与更新支付商
export const postsaveUpdatePayer = makeRequest<null, Partial<Request_API.saveUpdatePayerParams>>({
    url: PREFIX + 'company/payer/provider/save',
    method: 'post',
});
