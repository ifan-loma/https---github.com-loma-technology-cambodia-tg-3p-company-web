import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/merchant/';

export const getBankChannelSettings = makeRequest<Request_API.pageType<Request_API.Bank>>({
    url: PREFIX + 'bankChannelSettings/getBankChannelSettingsByCriteria',
    method: 'post',
});

export const deleteBankChannelSettings = (id: number) =>
    makeRequest<{}>({
        url: PREFIX + `bankChannelSettings/deleteBankChannelSettings/${id}`,
        method: 'delete',
    })();

export const updateBankChannelSetting = ({ params }) =>
    makeRequest<Request_API.Bank>({
        url: PREFIX + 'bankChannelSettings/updateBankChannelSettings/' + params.id,
        method: 'put',
        params,
    })();

export const createBankChannelSetting = makeRequest<null, Request_API.Bank>({
    url: PREFIX + 'bankChannelSettings/createBankChannelSettings',
    method: 'post',
});
