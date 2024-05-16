import makeRequest from '../request';

const METHODS = 'post';

const UAA_PREFIX = '/api-uaa/';
const COMPANY_PREFIX = 'merchant-backend-center/';
const MERCHANT_PREFIX = 'merchant-backend-center/';
const AGENT_PREFIX = 'merchant-backend-center/';
const USER_PREFIX = 'merchant-backend-center/';

export const postpreLogin = makeRequest<any, Request_API.loginParams>({
    url: UAA_PREFIX + 'oauth/validate/prelogin',
    method: METHODS,
});
export const post2FALogin = makeRequest<any, Request_API.loginParams>({
    url: UAA_PREFIX + 'oauth/validate/2FAValidate',
    method: METHODS,
});

export const postsaveRole = makeRequest<null, Partial<Request_API.saveRoleParams>>({
    url: USER_PREFIX + 'roles/save',
    method: METHODS,
});

export const postupdateRole = makeRequest<null, Partial<Request_API.saveRoleParams>>({
    url: USER_PREFIX + 'roles/update',
    method: METHODS,
});

export const postLoginLogs = makeRequest<Request_API.menuResult[]>({
    url: MERCHANT_PREFIX + '/merchant/loginLog/list',
    method: METHODS,
});

export const postmenuSaveOrUpdate = makeRequest<null, Request_API.menuSaveOrUpdateParams>({
    url: USER_PREFIX + 'menus/saveOrUpdate',
    method: METHODS,
});

export const postfindBlackListIps = makeRequest<Request_API.ipBlacklistResult, Request_API.ipParams>({
    url: MERCHANT_PREFIX + 'merchant/member/registrationIpLists',
    method: METHODS,
});

export const postSaveIp = makeRequest<null, Request_API.saveIPParams>({
    url: MERCHANT_PREFIX + 'merchant/addWhiteListIp',
    method: METHODS,
});

export const postSaveRegistrationIp = makeRequest<null, Request_API.saveIPParams>({
    url: MERCHANT_PREFIX + 'merchant/member/addRegistrationBlackListIp',
    method: METHODS,
});
export const postSaveLoginIp = makeRequest<null, Request_API.saveIPParams>({
    url: MERCHANT_PREFIX + 'merchant/member/addLoginBlackListIp',
    method: METHODS,
});

export const postfindSysLanguageList = makeRequest<Request_API.languageListVos[]>({
    url: MERCHANT_PREFIX + 'merchant/viewLanguage',
    method: METHODS,
});

export const postsaveUpdateUser = makeRequest<null, any>({
    url: MERCHANT_PREFIX + 'merchant/users/saveOrUpdate',
    method: METHODS,
});

export const postbatchReset2FA = makeRequest<null, Array<number>>({
    url: USER_PREFIX + 'users/batch/reset/2FASetting',
    method: METHODS,
});
export const postbatchturnon2FA = makeRequest<null, Array<number>>({
    url: USER_PREFIX + 'users/batch/set/2FAStatus/1',
    method: METHODS,
});

export const postbatchturnoff2FA = makeRequest<null, Array<number>>({
    url: USER_PREFIX + 'users/batch/set/2FAStatus/0',
    method: METHODS,
});
export const postTurnonoff2FA = makeRequest<null, Request_API.towFAStatusParams>({
    url: USER_PREFIX + 'users/set/2FAStatus',
    method: METHODS,
});

export const postReset2FA = makeRequest<null, Request_API.towFAStatusParams>({
    url: USER_PREFIX + 'users/reset/2FASetting',
    method: METHODS,
});

export const gameCategorySave = makeRequest<null, Request_API.GameCategory>({
    url: COMPANY_PREFIX + 'gameCategory/add',
    method: METHODS,
});

export const gameCategoryUpdate = makeRequest<null, Request_API.GameCategory>({
    url: COMPANY_PREFIX + 'gameCategory/update',
    method: METHODS,
});

export const postquerygameVenuDropDown = makeRequest<any, any>({
    url: MERCHANT_PREFIX + 'gameVenue/queryGameVenueList',
    method: METHODS,
});
export const postquerygameCategoryDropDown = makeRequest<any, any>({
    url: MERCHANT_PREFIX + 'game/queryGameCategoryList',
    method: METHODS,
});
export const postqueryactivitiesList = makeRequest<any, any>({
    url: MERCHANT_PREFIX + 'merchant/active/list',
    method: METHODS,
});
export const saveTemplate = makeRequest<any, any>({
    url: MERCHANT_PREFIX + 'merchant/active/saveOrUpdate',
    method: METHODS,
});

export const postfindWhiteListIps = makeRequest<Request_API.ipBlacklistResult, Request_API.ipParams>({
    url: MERCHANT_PREFIX + 'merchant/ipLists',
    method: METHODS,
});

export const postDeleteAd = makeRequest<Request_API.GameVenueWallet[]>({
    url: MERCHANT_PREFIX + 'advertisement/action/delete',
    method: METHODS,
});
export const postupdateStatusAd = makeRequest<Request_API.GameVenueWallet[]>({
    url: MERCHANT_PREFIX + 'advertisement/action/status',
    method: METHODS,
});
export const postupdateStatusCustomerservice = makeRequest<Request_API.customerServiceRes[]>({
    url: MERCHANT_PREFIX + 'customer/service/action/status',
    method: METHODS,
});
export const postDeleteCustomerservice = makeRequest<Request_API.GameVenueWallet[]>({
    url: MERCHANT_PREFIX + 'customer/service/action/delete',
    method: METHODS,
});
export const postqueryfindAllAds = makeRequest<Request_API.merchantListRes, Request_API.roleResultParams>({
    url: MERCHANT_PREFIX + 'advertisement/findAll',
    method: METHODS,
});
export const postSaveUpdateAd = makeRequest<null, any>({
    url: MERCHANT_PREFIX + 'advertisement/saveOrUpdate',
    method: METHODS,
});
export const postSaveUpdateCustomerService = makeRequest<null, any>({
    url: MERCHANT_PREFIX + 'customer/service/saveOrUpdate',
    method: METHODS,
});

export const postupdateGameCashback = (endpoint: string) => {
    return makeRequest<any, any>({
        url: MERCHANT_PREFIX + 'game/action/update/' + endpoint,
        method: METHODS,
    });
};

export const postregisterOrRechargeActiveStatistics = makeRequest<Request_API.merchantListRes, Request_API.WheelofFortuneStatsRes>({
    url: MERCHANT_PREFIX + 'merchant/active/registerOrRecharge/statistic',
    method: METHODS,
});
export const postWheelofFortuneActiveStatistics = makeRequest<Request_API.merchantListRes, Request_API.activityStatsRes>({
    url: MERCHANT_PREFIX + '/merchant/active/fortune/statistic',
    method: METHODS,
});
export const postactivityRecordsList = makeRequest<Request_API.activityRecordsParams, Request_API.activityRecordsRes>({
    url: MERCHANT_PREFIX + '/merchant/active/record',
    method: METHODS,
});
export const postupdateActivityStatus = makeRequest<Request_API.customerServiceRes[]>({
    url: MERCHANT_PREFIX + 'merchant/active/update/status',
    method: METHODS,
});

export const postactivityActiveList = makeRequest<any>({
    url: MERCHANT_PREFIX + 'merchant/active/activityActiveLists',
    method: METHODS,
});

export const createBankCardManagement = makeRequest<null, Request_API.Bank>({
    url: MERCHANT_PREFIX + 'bankCardManagement/createBankCardManagement',
    method: METHODS,
});

export const blackListLoginIpList = makeRequest<Request_API.ipBlacklistResult, Request_API.ipParams>({
    url: MERCHANT_PREFIX + 'merchant/member/loginIpLists',
    method: METHODS,
});

export const createBlackListLoginIp = makeRequest<null, Request_API.saveIPParams>({
    url: MERCHANT_PREFIX + 'merchant/member/addLoginBlackListIp',
    method: METHODS,
});

export const blackListRegistrationIpLists = makeRequest<Request_API.ipBlacklistResult, Request_API.ipParams>({
    url: MERCHANT_PREFIX + 'merchant/member/registrationIpLists',
    method: METHODS,
});

export const createBlackListRegistrationIp = makeRequest<null, Request_API.saveIPParams>({
    url: MERCHANT_PREFIX + 'merchant/member/addRegistrationBlackListIp',
    method: METHODS,
});

export const createMerchantAnnouncementConfig = makeRequest<null, Partial<Request_API.merchantAnnouncementConfigSaveParams>>({
    url: MERCHANT_PREFIX + 'merchantAnnouncementConfig/createMerchantAnnouncementConfig',
    method: METHODS,
});

export const getPaymentChannelSelectList = makeRequest<Request_API.PaymentType[]>({
    url: MERCHANT_PREFIX + 'incoming/channel/channelList',
    method: METHODS,
});

export const getDepositChannelSelectList = makeRequest<Request_API.PaymentType[]>({
    url: MERCHANT_PREFIX + 'depositChannelManager/selectList',
    method: METHODS,
});

export const getPayerSelectlList = makeRequest<Request_API.Payer[]>({
    url: MERCHANT_PREFIX + 'payerManager/selectList',
    method: METHODS,
});

export const getPaymentTypeSelectlList = makeRequest<Request_API.Payer[]>({
    url: MERCHANT_PREFIX + 'paymentProvider/paymentProviderSelectList',
    method: METHODS,
});

export const getDepositTypeSelectlList = makeRequest<Request_API.PaymentType[]>({
    url: MERCHANT_PREFIX + 'onlineDepositTypeManager/selectList',
    method: METHODS,
});

export const getDepositTabSelectlList = makeRequest<Request_API.DepositTab[]>({
    url: MERCHANT_PREFIX + 'depositTabConfig/selectList',
    method: METHODS,
});

export const getCurrencySelectList = makeRequest<Request_API.allCurrenciesRes[]>({
    url: MERCHANT_PREFIX + 'currency/currencySelectList',
    method: METHODS,
});

export const postOperationLogPageDropdown = makeRequest<any>({
    url: MERCHANT_PREFIX + 'merchant/operationLogDropdown',
    method: METHODS,
});

export const findAllFinanciaOfflineDisbursement = makeRequest<Request_API.Disbursement, Request_API.DisbursementSearchParams>({
    url: MERCHANT_PREFIX + 'financiaOffline/findAllFinanciaOfflineDisbursement',
    method: METHODS,
});

//代理提现管理-审核
export const updateAgentWithdrawalAudit = makeRequest({
    url: MERCHANT_PREFIX + 'financiaOffline/approveOrRejectWithdrawalOrders',
    method: METHODS,
});

//会员溢出审核
export const updateAgentOverflowAction = makeRequest({
    url: AGENT_PREFIX + 'agent/overflow/action/update',
    method: METHODS,
});
