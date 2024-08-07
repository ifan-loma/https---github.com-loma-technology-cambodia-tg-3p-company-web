/*
 * @Author: your name
 * @Date: 2024-07-30 15:38:54
 * @LastEditors: your name
 * @LastEditTime: 2024-08-01 18:10:28
 * @Description:
 * @FilePath: \kk-company-web-vue\src\api\apis\smsConfig.ts
 */
import makeRequest from '../../request';

const PREFIX = '/api-company-backend/';

// sms channel list - 短信频道列表
export const getfindSmsChannelList = makeRequest<Request_API.pageType<Request_API.smsChannelManagementRes[]>>({
    url: PREFIX + 'smsChannel/list',
    method: 'get',
});

// delete sms channel - 删除短信通道
export const deleteSmsChannel = makeRequest<{}>({
    url: PREFIX + `smsChannel/deleteSmsChannel`,
    method: 'delete',
});

// adding new sms channel - 添加新的短信通道
export const postaddSmsChannel = makeRequest<null, Partial<Request_API.saveSMSChannelParams>>({
    url: PREFIX + 'smsChannel/addSmsChannel',
    method: 'post',
});

// updating sms channel - 更新短信频道
export const postupdateSmsChannel = makeRequest<null, Partial<Request_API.saveSMSChannelParams>>({
    url: PREFIX + 'smsChannel/updateSmsChannel',
    method: 'post',
});

//update status of sms channel - 更新短信通道状态
export const postupdateSmsChannelStatus = makeRequest<null, any>({
    url: PREFIX + 'smsChannel/updateSmsChannelStatus',
    method: 'post',
});

// //sms channel list - 短信频道列表 基本信息(不分页)
// export const querySmsChannelAllList = makeRequest({
//     url: PREFIX + 'smsChannel/all/list',
//     method: 'get',
// });
