import makeRequest from '../../request';

const PREFIX = '/kkr-merchant-orchestration-center/';

//查询商户游戏场馆(根据游戏编码去重) Query the list of merchant game venues (remove duplicates based on game codes)
export const queryMerchantGameCode = makeRequest({
    url: PREFIX + 'merchantGameVenues/findMerchantGameVenueRemoveDuplicatesList',
    method: 'post',
});

//(商户)批量修改费率,洗码比例 (Merchant) Modify rates and code washing ratio in batches
export const updateMerchantGameVenueRateAndGameRate = makeRequest({
    url: PREFIX + 'merchantGameVenues/updateMerchantGameVenueRateAndGameRate',
    method: 'post',
});
