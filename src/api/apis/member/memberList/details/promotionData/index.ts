import makeRequest from '@/api/request';

const PREFIX = '/merchant-backend-center/';

//促銷數據 Promotional data
export const queryPromotionalData = makeRequest({
    url: PREFIX + 'membershipDetails/promotionalData',
    method: 'post',
});
