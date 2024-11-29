import makeRequest from '@/api/request';

const PREFIX = '/kkr-merchant-orchestration-center/';

//轮播图区域列表
export const queryCarouselAreaList = makeRequest<Request_API.carouselAreaRes[]>({
    url: PREFIX + '/advertisement/area/listing',
    method: 'get',
});

//轮播图跳转类型列表 List of slideshow jump types
export const queryRedirectListing = makeRequest<Request_API.redirectListRes[]>({
    url: PREFIX + 'advertisement/redirect/listing',
    method: 'get',
});

//广轮播图配置列表查询
export const postqueryfindAllAds = makeRequest<Request_API.merchantListRes, Request_API.advertisementParams>({
    url: PREFIX + 'advertisement/findAll',
    method: 'post',
});

//修改轮播图状态
export const postupdateStatusAd = makeRequest<any>({
    url: PREFIX + 'advertisement/update/status',
    method: 'post',
});

//删除轮播图
export const postDeleteAd = (id: number) =>
    makeRequest<any>({
        url: PREFIX + `advertisement/del/${id}`,
        method: 'post',
    })();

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
