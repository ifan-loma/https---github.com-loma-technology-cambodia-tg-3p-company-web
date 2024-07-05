import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/merchant/';

export const postqueryMerchantWalletPage = makeRequest<Request_API.merchantListRes, Request_API.roleResultParams>({
    url: PREFIX + 'merchantWallet/queryMerchantWalletPage',
    method: 'post',
});

export const postgeneralControlWalletSaveOrUpdate = makeRequest<null, Request_API.saveGeneralControlWalletParams>({
    url: PREFIX + 'merchantWallet/editWallet',
    method: 'post',
});
