import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/';

export const updateMerchantGameVenueRateAndGameRate = makeRequest({
    url: PREFIX + '/merchantGameVenues/updateMerchantGameVenueRateAndGameRate',
    method: 'post',
});
