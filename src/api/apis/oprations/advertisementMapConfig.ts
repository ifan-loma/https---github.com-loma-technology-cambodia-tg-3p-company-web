/*
 * @Author: your name
 * @Date: 2024-05-28 10:18:58
 * @LastEditors: your name
 * @LastEditTime: 2024-05-29 15:16:04
 * @Description:
 * @FilePath: \kk-merchant-web-vue\src\api\apis\oprations\advertisementMapConfig.ts
 */
import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/';
//根据商户查询语言下拉框 Query language drop-down box based on merchant
export const findLanguageBoxList = makeRequest({
    url: PREFIX + 'language/findLanguageBoxList',
    method: 'post',
});

//获取轮播图区域列表
export const getCarouselAreaList = makeRequest<Request_API.carouselAreaRes[]>({
    url: PREFIX + '/advertisement/area/listing',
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
export const postDeleteAd = (id: number) => {
    makeRequest<any>({
        url: PREFIX + `advertisement/del/${id}`,
        method: 'post',
    })();
};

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

export const getRedirectListing = makeRequest<Request_API.redirectListRes[]>({
    url: PREFIX + 'advertisement/redirect/listing',
    method: 'get',
});
