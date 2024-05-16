import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/';

export const postqueryfindAllAds = makeRequest<Request_API.merchantListRes, Request_API.roleResultParams>({
    url: PREFIX + 'advertisement/findAll',
    method: 'post',
});

export const postDeleteAd = makeRequest<Request_API.GameVenueWallet[]>({
    url: PREFIX + 'advertisement/action/delete',
    method: 'post',
});

export const postupdateStatusAd = makeRequest<Request_API.GameVenueWallet[]>({
    url: PREFIX + 'advertisement/action/status',
    method: 'post',
});

export const postSaveUpdateAd = makeRequest<null, any>({
    url: PREFIX + 'advertisement/saveOrUpdate',
    method: 'post',
});

export const postqueryactivitiesList = makeRequest<any, any>({
    url: PREFIX + 'merchant/active/list',
    method: 'post',
});

export const postquerygameCategoryDropDown = makeRequest<any, any>({
    url: PREFIX + 'game/queryGameCategoryList',
    method: 'post',
});

export const getRedirectListing = makeRequest<Request_API.pageType<Request_API.redirectListRes[]>>({
    url: PREFIX + 'advertisement/redirect/listing',
    method: 'get',
});

export const getCarouselArea = makeRequest<Request_API.pageType<Request_API.carouselAreaRes[]>>({
    url: PREFIX + 'advertisement/area/listing',
    method: 'get',
});
