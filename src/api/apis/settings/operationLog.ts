import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/merchant/';

export const postOperationLogPageDropdown = makeRequest<any>({
    url: PREFIX + 'operationLog/operationLogDropdown',
    method: 'post',
});
