import makeRequest from '@/api/request';

const PREFIX = '/kkr-merchant-orchestration-center/';

// 语言列表
export const _postfindSysLanguageList = makeRequest<Request_API.pageType<Request_API.sysLanguageListRes[]>, Request_API.sysLanguageListParams>({
    url: PREFIX + 'merchant/viewLanguage',
    method: 'post',
});

// 语言更新
export const postupdateSysLanguage = makeRequest({
    url: PREFIX + 'merchant/addOrEditLanguageMapping',
    method: 'post',
});
