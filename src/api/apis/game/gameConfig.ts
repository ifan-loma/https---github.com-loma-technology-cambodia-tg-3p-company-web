import makeRequest from '@/api/request';

const PREFIX = '/kkr-merchant-orchestration-center/';

// 游戏场馆配置列表
export const getMerchantListforGameVenues = makeRequest({
    url: PREFIX + 'merchantGameVenues/rateConfigurationList',
    method: 'post',
});

// (商户)批量修改费率,洗码比例 (Merchant) Modify rates and code washing ratio in batches
export const batchSaveOrUpdateGameVenueConfiguration = makeRequest({
    url: PREFIX + 'merchantGameVenues/updateMerchantGameVenueRateAndGameRate',
    method: 'post',
});

//(运营商)查询游戏配置:商户游戏场馆与三方商户信息绑定列表 (Operator) Query game configuration: Binding list of merchant game venues and third-party merchant information
export const getGameBindList = makeRequest({
    url: PREFIX + 'merchantGameVenues/findThirdPartyMerchantBindingList',
    method: 'post',
});

//(运营商)查询三方商户默认信息配置格式 (operator)Query the default information configuration format of third-party merchants
export const queryThirdGameProviderList = makeRequest({
    url: PREFIX + 'merchantGameVenues/queryDefaultConfiguration',
    method: 'post',
});

//(运营商)编辑三方游戏商户配置 (operator)Edit third-party game merchant configuration
export const editVenueConfig = makeRequest({
    url: PREFIX + 'merchantGameVenues/update',
    method: 'post',
});

//(运营商)保存三方游戏商户配置 (operator)Save third-party game merchant configuration
export const addVenueConfig = makeRequest({
    url: PREFIX + 'merchantGameVenues/add',
    method: 'post',
});
