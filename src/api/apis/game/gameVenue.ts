/*
 * @Author: your name
 * @Date: 2024-07-31 14:39:35
 * @LastEditors: your name
 * @LastEditTime: 2024-08-02 17:49:34
 * @Description:
 * @FilePath: \kk-merchant-web-vue\src\api\apis\game\gameVenue.ts
 */
import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/';

//商户游戏场馆分页 Merchant game venue list pagination
export const QueryMerchantGameVenuePage = makeRequest({
    url: PREFIX + 'merchantGameVenuePage',
    method: 'post',
});

//编辑商户游戏场馆 Edit Merchant Gaming Venue
export const updateMerchantGameVenueManagement = makeRequest({
    url: PREFIX + 'updateMerchantGameVenueManagement',
    method: 'put',
});

//查询商户游戏分类列表 Merchant venue classification drop-down list
export const queryMerchantGameCategoryList = makeRequest({
    url: PREFIX + 'queryMerchantGameCategoryList',
    method: 'post',
});

//游戏列表分页查询 - Game List Paging
export const queryGameListPage = makeRequest({
    url: PREFIX + 'game/queryGameListPage',
    method: 'post',
});

//根据游戏场馆查询子游戏类型分类 Query sub-game type classification based on game venues
export const queryGameClassificationList = makeRequest({
    url: PREFIX + 'game/queryGameClassificationList',
    method: 'post',
});

//查询商户游戏场馆列表 Query the list of merchant game venues
export const getfindAllGameVenue = makeRequest<Request_API.GameVenue[]>({
    url: PREFIX + 'merchantGameVenues/findGameVenueByMerchantList',
    method: 'post',
});
