import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/';

// 语言映射列表
export const postViewLanguageMapping = makeRequest<Request_API.viewLanguageMappingParams, Request_API.viewLanguageMappingParams>({
    url: PREFIX + 'company/merchant/viewLanguageMapping',
    method: 'post',
});

// 新增语言映射
export const postaddLanguageMapping = makeRequest<null, Request_API.saveLanguageMappingReqParams[]>({
    url: PREFIX + 'company/merchant/addOrEditLanguageMapping',
    method: 'post',
});

// 语言列表
export const _postfindSysLanguageList = makeRequest<Request_API.pageType<Request_API.sysLanguageListRes[]>, Request_API.sysLanguageListParams>({
    url: PREFIX + 'language/list',
    method: 'post',
});

// 语言删除
export const deleteSysLanguage = makeRequest<null, any>({
    url: PREFIX + `language/delete`,
    method: 'delete',
});

// 语言新增
export const postaddSysLanguage = makeRequest<null, Partial<Request_API.saveSysLanguageParams>>({
    url: PREFIX + 'language/add',
    method: 'post',
});

// 语言更新
export const postupdateSysLanguage = makeRequest<null, Partial<Request_API.saveSysLanguageParams>>({
    url: PREFIX + 'language/update',
    method: 'post',
});
