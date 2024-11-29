import makeRequest from '@/api/request';

const PREFIX = '/kkr-merchant-orchestration-center/';

//基本訊息 Basic Information
export const queryBasicInformation = makeRequest({
    url: PREFIX + 'membershipDetails/basicInformation',
    method: 'get',
});
