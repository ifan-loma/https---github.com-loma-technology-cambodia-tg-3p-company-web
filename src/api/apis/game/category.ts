/*
 * @Author: your name
 * @Date: 2024-07-31 14:39:35
 * @LastEditors: your name
 * @LastEditTime: 2024-08-02 17:49:02
 * @Description:
 * @FilePath: \kk-merchant-web-vue\src\api\apis\game\category.ts
 */
import makeRequest from '../../request';

const PREFIX = '/kkr-merchant-orchestration-center/';

//分页查询商户游戏分类 Merchant game venue list pagination
export const queryMerchantGameCategoryPage = makeRequest({
    url: PREFIX + 'queryMerchantGameCategoryPage',
    method: 'post',
});

//商户编辑游戏分类 Merchant editing game classification
export const updateMerchantGameCategory = makeRequest({
    url: PREFIX + 'updateMerchantGameCategory',
    method: 'put',
});
