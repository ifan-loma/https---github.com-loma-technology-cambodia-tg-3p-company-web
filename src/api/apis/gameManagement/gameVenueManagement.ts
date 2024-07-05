import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/merchant/';

//查询游戏下拉列表
export const getGameVenueList = makeRequest<Request_API.pageType<Request_API.GameVenue[]>>({
    url: PREFIX + 'gameVenue/queryGameVenuePage',
    method: 'post',
});

export const gameVenueUpdate = makeRequest<null, Request_API.GameVenue>({
    url: PREFIX + 'gameVenue/update',
    method: 'put',
});

export const postquerygameVenuDropDown = makeRequest<any, any>({
    url: PREFIX + 'gameVenue/queryGameVenueList',
    method: 'post',
});
