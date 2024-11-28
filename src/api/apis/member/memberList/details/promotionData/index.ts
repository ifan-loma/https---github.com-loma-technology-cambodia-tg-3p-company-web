import makeRequest from '@/api/request';

const PREFIX = '/kkr-merchant-orchestration-center/';

//促銷數據 Promotional data
export const queryPromotionalData = makeRequest({
    url: PREFIX + 'membershipDetails/promotionalData',
    method: 'get',
});
