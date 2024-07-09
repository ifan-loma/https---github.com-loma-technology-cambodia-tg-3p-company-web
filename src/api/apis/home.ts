import makeRequest from '../request';

const PREFIX = '/merchant-backend-center/';

export const getHomeData = makeRequest({
    url: PREFIX + 'homeData',
    method: 'get',
});
