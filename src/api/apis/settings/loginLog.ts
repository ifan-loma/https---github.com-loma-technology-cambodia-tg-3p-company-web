/*
 * @Description:
 * @Author: Disha
 * @Date: 2024-06-10 09:57:51
 * @LastEditors: Disha
 * @LastEditTime: 2024-07-09 12:40:35
 * @FilePath: \kk-merchant-web-vue\src\api\apis\settings\loginLog.ts
 */
import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center';

export const postLoginLogs = makeRequest<Request_API.menuResult[]>({
    url: PREFIX + '/merchant/loginLog/list',
    method: 'post',
});
