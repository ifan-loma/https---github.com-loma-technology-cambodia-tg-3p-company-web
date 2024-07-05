import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/merchant/';

export const getGameList = makeRequest<Request_API.pageType<Request_API.Game[]>>({
    url: PREFIX + 'game/queryMerchantListPage',
    method: 'post',
});

export const gameUpdate = makeRequest<null, Request_API.Game>({
    url: PREFIX + 'game/update',
    method: 'put',
});
