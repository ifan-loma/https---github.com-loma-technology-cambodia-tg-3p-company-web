import makeRequest from '../../request';

const PREFIX = '/kkr-merchant-orchestration-center/';

export const getCmsLink = makeRequest({
    url: PREFIX + 'users/getCmsLink',
    method: 'get',
});
