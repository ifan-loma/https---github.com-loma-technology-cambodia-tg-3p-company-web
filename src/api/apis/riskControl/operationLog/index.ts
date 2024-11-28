import makeRequest from '@/api/request';

const PREFIX = '/kkr-merchant-orchestration-center/';

//商家查找操作日誌列表 For Merchant find Operation Log List
export const queryOperationLogList = makeRequest<any>({
    url: PREFIX + 'operationLog/list',
    method: 'post',
});

//操作日志导出 - Operation Log export
export const queryOperationLogExport = makeRequest<any>({
    url: PREFIX + 'operationLog/export',
    method: 'post',
    isExport: true,
});
