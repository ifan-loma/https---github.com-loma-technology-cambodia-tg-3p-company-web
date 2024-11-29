/*
 * @Author: your name
 * @Date: 2024-07-30 15:38:54
 * @LastEditors: your name
 * @LastEditTime: 2024-08-08 18:59:56
 * @Description:
 * @FilePath: \kk-merchant-web-vue\src\api\apis\sms\smsCode.ts
 */
import makeRequest from '../../request';

const PREFIX = '/kkr-merchant-orchestration-center/';

//簡訊驗證碼分頁 sms verify code pagination
export const getSmsChannelConfigListVerificationCodes = makeRequest({
    url: PREFIX + 'smsChannelConfig/listVerificationCodes',
    method: 'post',
});
