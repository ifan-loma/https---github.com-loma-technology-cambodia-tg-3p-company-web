/*
 * @Author: your name
 * @Date: 2024-07-31 14:39:35
 * @LastEditors: your name
 * @LastEditTime: 2024-08-07 15:38:09
 * @Description:
 * @FilePath: \kk-merchant-web-vue\src\api\apis\memberManagement\thirdPartyAccount.ts
 */
import makeRequest from '../../../request';

const PREFIX = '/kkr-merchant-orchestration-center/';

//三方账号查询
export const queryMemberThirdAccountList = makeRequest({
    url: PREFIX + 'merchant/member/third/account/list',
    method: 'post',
});
