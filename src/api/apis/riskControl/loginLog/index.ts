import makeRequest from '@/api/request';

const PREFIX = '/kkr-merchant-orchestration-center/';

//登录日志查询 - Login log query
export const loginLogList = makeRequest({
    url: PREFIX + 'merchant/loginLog/list',
    method: 'post',
});

//登录日志导出 - Login log export
export const loginLogListExport = makeRequest({
    url: PREFIX + 'merchant/loginLog/export',
    method: 'post',
    isExport: true,
});
