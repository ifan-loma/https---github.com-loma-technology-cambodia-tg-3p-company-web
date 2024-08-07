import makeRequest from '../request';
const PREFIX = '/merchant-backend-center/';

//获取币种列表
export const postCurrencyList = makeRequest<Request_API.pageType<Request_API.allCurrenciesRes[]>, Request_API.currencyListParams>({
    url: PREFIX + 'currency/list',
    method: 'post',
});

// 新增币种
export const postaddCurrency = makeRequest<null, Partial<Request_API.saveCurrencyParams>>({
    url: PREFIX + 'currency/add',
    method: 'post',
});

// 更新币种
export const putupdateCurrency = makeRequest<null, Partial<Request_API.saveCurrencyParams>>({
    url: PREFIX + 'currency/update',
    method: 'put',
});

// 删除币种
export const deleteCurrency = makeRequest<{}>({
    url: PREFIX + `currency/delete`,
    method: 'delete',
});
