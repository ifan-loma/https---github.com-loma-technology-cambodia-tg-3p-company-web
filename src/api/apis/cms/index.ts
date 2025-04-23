import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/';

export const getCmsLink = makeRequest({
    url: PREFIX + 'users/getCmsLink',
    method: 'get',
});
