import makeRequest from '@/api/request';

const PREFIX = '/merchant-backend-center/';

//基本訊息 Basic Information
export const queryBasicInformation = makeRequest({
    url: PREFIX + 'membershipDetails/basicInformation',
    method: 'post',
});
