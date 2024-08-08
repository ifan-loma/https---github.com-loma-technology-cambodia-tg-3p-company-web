/*
 * @Author: your name
 * @Date: 2024-08-07 19:36:42
 * @LastEditors: your name
 * @LastEditTime: 2024-08-08 13:40:15
 * @Description:
 * @FilePath: \kk-merchant-web-vue\src\api\apis\merchant\merchantLanguageConfig.ts
 */
import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/';

// 语言列表
export const _postfindSysLanguageList = makeRequest<Request_API.pageType<Request_API.sysLanguageListRes[]>, Request_API.sysLanguageListParams>({
    url: PREFIX + 'merchant/viewLanguage',
    method: 'post',
});

// 语言更新
export const postupdateSysLanguage = makeRequest({
    url: PREFIX + 'merchant/addOrEditLanguageMapping',
    method: 'post',
});
