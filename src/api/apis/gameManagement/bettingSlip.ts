import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/merchant/';

export const postqueryBettingRecords = makeRequest<Request_API.pageType<Request_API.Game[]>>({
    url: PREFIX + 'gameBetRecord/queryListPage',
    method: 'post',
});

export const postqueryGameListBasedonVenue = makeRequest<any, any>({
    url: PREFIX + 'game/queryGameList',
    method: 'post',
});
