import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/merchant/';

export const getfindCustomerService = makeRequest<Request_API.customerServiceRes[], Request_API.customerServiceParams>({
    url: PREFIX + 'customer/service/findAll',
    method: 'get',
});

export const postupdateStatusCustomerservice = makeRequest<Request_API.customerServiceRes[]>({
    url: PREFIX + 'customer/service/action/status',
    method: 'post',
});

export const postDeleteCustomerservice = makeRequest<Request_API.GameVenueWallet[]>({
    url: PREFIX + 'customer/service/action/delete',
    method: 'post',
});

export const postSaveUpdateCustomerService = makeRequest<null, any>({
    url: PREFIX + 'customer/service/saveOrUpdate',
    method: 'post',
});
