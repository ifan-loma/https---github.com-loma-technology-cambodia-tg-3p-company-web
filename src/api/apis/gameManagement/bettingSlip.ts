/*
 * @Author: your name
 * @Date: 2024-05-28 10:18:58
 * @LastEditors: your name
 * @LastEditTime: 2024-07-30 14:27:39
 * @Description:
 * @FilePath: \kk-merchant-web-vue\src\api\apis\gameManagement\bettingSlip.ts
 */
import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/';

//报表管理-投注记录
export const reportBetRecordPage = makeRequest<any, any>({
    url: PREFIX + 'report/betRecordPage',
    method: 'post',
});
//商户游戏场馆下拉列表 Merchant Game Venue Dropdown List
export const queryGameVenueList = makeRequest({
    url: PREFIX + 'gameVenue/queryGameVenueList',
    method: 'post',
});

export const postqueryGameListBasedonVenue = makeRequest<any, any>({
    url: PREFIX + 'game/queryGameList',
    method: 'post',
});
