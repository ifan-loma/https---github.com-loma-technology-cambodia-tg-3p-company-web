import makeRequest from '@/api/request';

const PREFIX = '/merchant-backend-center/';

// 游戏场馆配置列表
export const getMerchantListforGameVenues = makeRequest({
    url: PREFIX + 'merchantGameVenues/rateConfigurationList',
    method: 'post',
});

// (商户)批量修改费率,洗码比例 (Merchant) Modify rates and code washing ratio in batches
export const batchSaveOrUpdateGameVenueConfiguration = makeRequest({
    url: PREFIX + 'gameVenueConfiguration/updateMerchantGameVenueRateAndGameRate',
    method: 'post',
});
