import makeRequest from '../../request';
const PREFIX = '/merchant-backend-center/merchant/';

export const getBankCardManagement = makeRequest<Request_API.pageType<Request_API.Bank>>({
    url: PREFIX + 'bankCardManagement/getBankCardManagementByCriteria',
    method: 'post',
});

export const deleteBankCardManagement = (id: number) =>
    makeRequest<{}>({
        url: PREFIX + `bankCardManagement/deleteBankCardManagement/${id}`,
        method: 'post',
    })();

export const updateBankChannelManagement = ({ params }) =>
    makeRequest<Request_API.Bank>({
        url: PREFIX + 'bankCardManagement/updateBankCardManagement/' + params.id,
        method: 'post',
        params,
    })();

export const getValidBankChannelSettings = makeRequest<Request_API.Bank[]>({
    url: PREFIX + 'bankChannelSettings/getValidBankChannelSettings',
    method: 'get',
});

export const createBankCardManagement = makeRequest<null, Request_API.Bank>({
    url: PREFIX + 'bankCardManagement/createBankCardManagement',
    method: 'post',
});
