import makeRequest from '../request';

const METHODS = 'get';
const MERCHANT_PREFIX = 'merchant-backend-center/';
const USER_PREFIX = 'merchant-backend-center/';
const PREFIX = 'merchant-backend-center/';

export const getMenus = makeRequest<Request_API.pageType<Request_API.menuResult[]>, Partial<Request_API.menuParams>>({
    url: USER_PREFIX + 'menus/findAll',
    method: METHODS,
});

export const getRolesList = makeRequest<Request_API.pageType<Request_API.roleResult[]>>({
    url: USER_PREFIX + 'rolesByUserType',
    method: METHODS,
});

export const getfindUsers = makeRequest<Request_API.roleResult[], Request_API.roleResultParams>({
    url: MERCHANT_PREFIX + 'merchant/users/findMerchantUsers',
    method: METHODS,
});

export const getUserMenus = makeRequest<Request_API.pageType<Request_API.menuResult[]>>({
    url: USER_PREFIX + 'menus/current',
    method: METHODS,
});

export const getlogOut = makeRequest({
    url: 'api-uaa/oauth/remove/token',
    method: METHODS,
});

export const getfindAllMerchant = makeRequest<Request_API.merchantListRes, Request_API.roleResultParams>({
    url: PREFIX + 'company/merchant/findAllMerchant',
    method: METHODS,
});

export const getfindAllMerchantNameAndCode = makeRequest<Request_API.pageType<Request_API.merchantNameAndCodeRes[]>>({
    url: PREFIX + 'company/merchant/findAllMerchantNameAndCode',
    method: METHODS,
});

export const getfindAdmins = makeRequest<Request_API.pageType<Request_API.MerchantAdminListResult[]>, Request_API.MerchantAdminListParams>({
    url: PREFIX + 'merchant/admin/findAll',
    method: METHODS,
});

export const getgenerateMerchantSerialNumber = makeRequest<string>({
    url: PREFIX + 'company/merchant/merchantSerialNumber',
    method: METHODS,
});

export const getcountMerchantMember = makeRequest<Request_API.pageType<Request_API.countMerchantMemberRes>>({
    url: PREFIX + 'company/merchant/countMerchantMember',
    method: METHODS,
});

export const getfindMerchantCompleteData = (id: number) => {
    return makeRequest<Request_API.MerchantCompleteDataRes>({
        url: PREFIX + `company/merchant/findMerchant/${id}`,
        method: METHODS,
    })();
};

export const geteventAcitivity = makeRequest<Request_API.pageType<Request_API.ActivityRes[]>>({
    url: PREFIX + 'activity/listEventActivity',
    method: METHODS,
});

export const getWithdrawalsList = makeRequest<Request_API.pageType<Request_API.WithdrawalsListRes[]>>({
    url: PREFIX + 'master/withdrawals/list',
    method: METHODS,
});

export const getfindAllPayer = makeRequest<Request_API.pageType<Request_API.findAllPayerRes[]>, Request_API.payerParams>({
    url: PREFIX + 'company/payer/findAllPayer',
    method: METHODS,
});
export const getListOfPayerNameAndCode = makeRequest<Request_API.pageType<Request_API.payerNameAndCodeRes[]>>({
    url: PREFIX + 'company/payer/list/nameAndCode',
    method: METHODS,
});

export const getfindAllPaymentChannel = makeRequest<Request_API.pageType<Request_API.FindAllPaymentChannelRes[]>, any>({
    url: PREFIX + 'company/merchant/payment/channel/findAll',
    method: METHODS,
});

export const postMerchantVipManagementLanguages = makeRequest<Request_API.MerchantVipManagementLanguages[]>({
    url: MERCHANT_PREFIX + 'merchant/vip/management/languages',
    method: METHODS,
});

export const getCarouselArea = makeRequest<Request_API.pageType<Request_API.carouselAreaRes[]>>({
    url: MERCHANT_PREFIX + 'advertisement/area/listing',
    method: METHODS,
});
export const getRedirectListing = makeRequest<Request_API.pageType<Request_API.redirectListRes[]>>({
    url: MERCHANT_PREFIX + 'advertisement/redirect/listing',
    method: METHODS,
});

export const getfindCustomerService = makeRequest<Request_API.customerServiceRes[], Request_API.customerServiceParams>({
    url: MERCHANT_PREFIX + 'customer/service/findAll',
    method: METHODS,
});

export const getValidBankChannelSettings = makeRequest<Request_API.Bank[]>({
    url: MERCHANT_PREFIX + 'bankChannelSettings/getValidBankChannelSettings',
    method: METHODS,
});

export const getMerchantAnnouncementConfigByCriteria = makeRequest<Request_API.pageType<Request_API.GameVenue[]>>({
    url: MERCHANT_PREFIX + 'merchantAnnouncementConfig/getMerchantAnnouncementConfigByCriteria',
    method: METHODS,
});

export const getactiveDetail = (id: string) => {
    return makeRequest<any>({
        url: MERCHANT_PREFIX + `merchant/active/detail/${id}`,
        method: METHODS,
    })();
};

export const getAgentRelationships = makeRequest<Request_API.FindMerchanAgenttListRes>({
    url: MERCHANT_PREFIX + 'agentRelationships/getAgentRelationships',
    method: METHODS,
});

//手机号列表
export const queryPhoneList = makeRequest({
    url: PREFIX + 'phone/list',
});

export const getfindRolesForMerchantId = makeRequest({
    url: USER_PREFIX + 'findRolesForMerchantId',
    method: METHODS,
});

//
export const queryAgentWithdrawalsDetails = (agentId: number) => {
    return makeRequest({
        url: MERCHANT_PREFIX + `merchant/master/socialAccount/list/${agentId}`,
        method: METHODS,
    });
};
