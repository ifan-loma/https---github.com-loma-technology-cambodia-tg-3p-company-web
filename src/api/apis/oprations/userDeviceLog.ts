import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/merchant/';

export const getfindAllUserDevices = makeRequest<Request_API.merchantListRes, Request_API.roleResultParams>({
    url: PREFIX + 'login/device/findAll',
    method: 'get',
});

export const getfindAllContact = (deviceid: string) => {
    return makeRequest<Request_API.pageType<Request_API.addMerchantRes[]>>({
        url: PREFIX + `login/device/findAllContact/${deviceid}`,
        method: 'get',
    })();
};
