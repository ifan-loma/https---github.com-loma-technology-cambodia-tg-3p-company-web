/*
 * @Author: your name
 * @Date: 2024-07-30 15:38:54
 * @LastEditors: your name
 * @LastEditTime: 2024-08-08 18:59:07
 * @Description:
 * @FilePath: \kk-merchant-web-vue\src\api\apis\sms\list.ts
 */
import makeRequest from '../../request';

const PREFIX = '/kkr-merchant-orchestration-center/';

// 商家簡訊管道分頁 merchant sms channel pagination
export const getfindSmsChannelList = makeRequest({
    url: PREFIX + 'smsChannelConfig/list',
    method: 'get',
});

//update status of sms channel - 更新短信通道状态
export const postupdateSmsChannelStatus = makeRequest({
    url: PREFIX + 'smsChannelConfig/updateStatus',
    method: 'post',
});

//查询通道详情
export const getSmsChannelConfigConfigDetail = makeRequest({
    url: PREFIX + 'smsChannelConfig/configDetail',
    method: 'get',
});

//儲存或更新商家配置 save or update merchant config
export const addOrUpdateSmsChannelConfig = makeRequest({
    url: PREFIX + 'smsChannelConfig/addOrUpdateSmsChannelConfig',
    method: 'post',
});
