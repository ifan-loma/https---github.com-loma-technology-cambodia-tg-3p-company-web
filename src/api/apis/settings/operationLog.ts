import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/';

//操作日誌下拉選單 Operation log dropdown
export const postOperationLogPageDropdown = makeRequest<any>({
    url: PREFIX + 'operationLog/operationLogDropdown',
    method: 'post',
});

//商家查找操作日誌列表 For Merchant find Operation Log List
export const queryOperationLogList = makeRequest<any>({
    url: PREFIX + 'operationLog/list',
    method: 'post',
});
