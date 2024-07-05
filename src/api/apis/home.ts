/*
 * @Description: 
 * @Author: Disha
 * @Date: 2024-06-10 09:57:49
 * @LastEditors: Disha
 * @LastEditTime: 2024-07-05 17:18:50
 * @FilePath: \kk-merchant-web-vue\src\api\apis\home.ts
 */
import makeRequest from '../request';

const PREFIX = '/merchant-backend-center/merchant/';

export const getHomeData = makeRequest({
    url: PREFIX + 'homeData',
    method: 'get',
});
