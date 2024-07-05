import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/merchant/';

export const postupdateGameCashback = (endpoint: string) => {
    return makeRequest<any, any>({
        url: PREFIX + 'game/action/update/' + endpoint,
        method: 'post',
    });
};
