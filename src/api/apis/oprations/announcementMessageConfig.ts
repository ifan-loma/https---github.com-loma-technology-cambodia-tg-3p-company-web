import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/';

export const getMerchantAnnouncementConfigByCriteria = makeRequest<Request_API.pageType<Request_API.GameVenue[]>>({
    url: PREFIX + 'merchantAnnouncementConfig/getMerchantAnnouncementConfigByCriteria',
    method: 'get',
});

export const deleteMerchantAnnouncementConfig = (id: number) =>
    makeRequest<{}>({
        url: PREFIX + `merchantAnnouncementConfig/deleteMerchantAnnouncementConfig/${id}`,
        method: 'delete',
    })();

export const updateMerchantAnnouncementConfigStatus = ({ params }) =>
    makeRequest<Request_API.merchantAnnouncementConfigSaveParams>({
        url: PREFIX + 'merchantAnnouncementConfig/loadingAndUnloadingInterface/' + params.id + '?status=' + params.status,
        method: 'put',
    })();

export const createMerchantAnnouncementConfig = makeRequest<null, Partial<Request_API.merchantAnnouncementConfigSaveParams>>({
    url: PREFIX + 'merchantAnnouncementConfig/createMerchantAnnouncementConfig',
    method: 'post',
});

export const updateMerchantAnnouncementConfig = ({ params }) =>
    makeRequest<Request_API.merchantAnnouncementConfigSaveParams>({
        url: PREFIX + 'merchantAnnouncementConfig/updateMerchantAnnouncementConfig/' + params.id,
        method: 'put',
        params,
    })();
