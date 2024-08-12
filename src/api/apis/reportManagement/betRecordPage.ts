import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/';

export const postBetRecordPage = makeRequest({
    url: PREFIX + 'report/betRecordPage',
    method: 'post',
});
