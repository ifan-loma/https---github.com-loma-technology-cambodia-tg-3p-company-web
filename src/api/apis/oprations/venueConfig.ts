import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/';

//查询商户游戏编码 Query merchant game code
export const queryMerchantGameCode = makeRequest({
    url: PREFIX + 'merchantGameVenues/findMerchantGameVenueRemoveDuplicatesList',
    method: 'post',
});

//(商户)批量修改费率,洗码比例 (Merchant) Modify rates and code washing ratio in batches
export const updateMerchantGameVenueRateAndGameRate = makeRequest({
    url: PREFIX + '/merchantGameVenues/updateMerchantGameVenueRateAndGameRate',
    method: 'post',
});
