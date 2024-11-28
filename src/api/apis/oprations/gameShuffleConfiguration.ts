import makeRequest from '../../request';

const PREFIX = '/kkr-merchant-orchestration-center/';

export const postupdateGameCashback = (endpoint: string) => {
    return makeRequest<any, any>({
        url: PREFIX + 'game/action/update/' + endpoint,
        method: 'post',
    });
};

export const getGameList = makeRequest<Request_API.pageType<Request_API.Game[]>>({
    url: PREFIX + 'game/queryMerchantListPage',
    method: 'post',
});
