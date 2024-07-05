import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/merchant/';

export const postgetBankCardManagement = makeRequest<Request_API.GetBankCardManagementRes, Request_API.GetBankCardManagementParams>({
    url: PREFIX + 'bankCardManagement/getBankCardManagement',
    method: 'post',
});

export const putupdateByCardStatus = makeRequest<null, Request_API.UpdateByBindingStatusParams>({
    url: PREFIX + 'bankCardManagement/updateByCardStatus',
    method: 'put',
});

export const putupdateByRemarks = makeRequest<null, Request_API.UpdateByBindingStatusParams>({
    url: PREFIX + 'bankCardManagement/updateByRemarks',
    method: 'put',
});
