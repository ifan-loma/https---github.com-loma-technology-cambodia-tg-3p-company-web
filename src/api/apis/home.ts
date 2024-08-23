import makeRequest from '../request';

const PREFIX = '/merchant-backend-center/';

export const getHomeData = makeRequest({
    url: PREFIX + 'homeData',
    method: 'get',
});

//根据语种查询国际化翻译 -- Search for international translations by language
export const getTanslateMessages = makeRequest({
    url: PREFIX + 'merchant/i18nLanguageKey/messages',
    method: 'get',
});

//根据商户查询语言下拉框 Query language drop-down box based on merchant
export const queryLangeageList = makeRequest({
    url: PREFIX + 'language/findLanguageBoxList',
    method: 'get',
});
