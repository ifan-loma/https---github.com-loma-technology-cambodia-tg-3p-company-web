import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/merchant/';

export const getMerchantAnnouncementConfigByCriteria = makeRequest<Request_API.pageType<Request_API.GameVenue[]>>({
    url: PREFIX + 'merchantAnnouncementConfig/getMerchantAnnouncementConfigByCriteria',
    method: 'get',
});

export const deleteMerchantAnnouncementConfig = (id: number) =>
    makeRequest<{}>({
        url: PREFIX + `merchantAnnouncementConfig/deleteMerchantAnnouncementConfig/${id}`,
        method: 'delete',
    })();

export const updateMerchantAnnouncementConfigStatus = makeRequest<Request_API.merchantAnnouncementConfigSaveParams>({
    url: PREFIX + 'merchantAnnouncementConfig/updateStatus',
    method: 'post',
});

export const createMerchantAnnouncementConfig = makeRequest<null, Partial<Request_API.merchantAnnouncementConfigSaveParams>>({
    url: PREFIX + 'merchantAnnouncementConfig/createMerchantAnnouncementConfig',
    method: 'post',
});

export const updateMerchantAnnouncementConfig = makeRequest<Request_API.merchantAnnouncementConfigSaveParams>({
    url: PREFIX + 'merchantAnnouncementConfig/updateMerchantAnnouncementConfig',
    method: 'post',
});
