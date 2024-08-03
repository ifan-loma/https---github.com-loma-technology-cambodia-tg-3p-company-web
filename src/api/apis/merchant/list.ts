/*
 * @Author: your name
 * @Date: 2024-07-30 15:48:34
 * @LastEditors: your name
 * @LastEditTime: 2024-08-03 16:47:30
 * @Description:
 * @FilePath: \kk-merchant-web-vue\src\api\apis\merchant\list.ts
 */
import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/';

// 新增商户
export const postaddMerchant = makeRequest<Request_API.addMerchantRes, Partial<Request_API.saveMerchantParams>>({
    url: PREFIX + 'merchant/addSubMerchant',
    method: 'post',
});

//删除商户
export const deleteMerchant = makeRequest<any, any>({
    url: PREFIX + 'merchant/deleteMerchant',
    method: 'post',
});

// 修改商户状态
export const putMerchantupdateStatus = makeRequest<null, Request_API.merchantStatusParams>({
    url: PREFIX + 'merchant/update/status',
    method: 'put',
});

//商户列表-Find All Merchant
export const getfindAllMerchant = makeRequest<any>({
    url: PREFIX + 'merchant/findAllMerchant',
    method: 'get',
});

// 获取商户详情
export const getfindMerchantCompleteData = (id: number) => {
    return makeRequest<Request_API.MerchantCompleteDataRes>({
        url: PREFIX + `merchant/findMerchant/${id}`,
        method: 'get',
    })();
};

//获取角色下拉
export const getrolesDropDownBox = makeRequest<any, any>({
    url: PREFIX + 'roles/rolesDropDownBox',
    method: 'post',
});

// 获取所有商户名称和编码
export const getfindAllMerchantNameAndCode = makeRequest<Request_API.pageType<Request_API.merchantNameAndCodeRes[]>>({
    url: PREFIX + 'merchant/findAllMerchantNameAndCode',
    method: 'get',
});

//获取支付商下拉列表
export const getpPayerProviderList = makeRequest<any>({
    url: PREFIX + 'paymentProvider/selectList',
    method: 'post',
});

// 获取商户编号
export const getgenerateMerchantSerialNumber = makeRequest<string>({
    url: PREFIX + 'merchant/merchantSerialNumber',
    method: 'get',
});

//查询商户游戏场馆列表 Query the list of merchant game venues
export const getfindAllGameVenue = makeRequest<Request_API.GameVenue[]>({
    url: PREFIX + 'merchantGameVenues/findGameVenueByMerchantList',
    method: 'post',
});

//修改商户ip控制状态 -- Modify ip control status
export const updateIpWhiteSwitch = makeRequest<any>({
    url: PREFIX + 'ipList/merchant/update/switch',
    method: 'post',
});

//商家短信通道列表
export const querySmsChannelAllList = makeRequest({
    url: PREFIX + 'smsChannelConfig/id/list',
    method: 'get',
});

//merchant sms channel config - 查询商户短信通道配置
export const querySmsChannelConfigDetail = makeRequest({
    url: PREFIX + 'smsChannelConfig/configDetail',
    method: 'get',
});

//儲存或更新商家配置 save or update merchant config
export const addOrUpdateSmsChannelConfig = makeRequest({
    url: PREFIX + 'smsChannelConfig/addOrUpdateSmsChannelConfig',
    method: 'post',
});

//查询所有的活动类型信息 - all activity list
export const queryAllActivityList = makeRequest({
    url: PREFIX + 'merchant/active/activityActiveLists',
    method: 'post',
});
