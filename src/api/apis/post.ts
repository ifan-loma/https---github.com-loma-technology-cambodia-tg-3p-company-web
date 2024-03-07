import makeRequest from '../request';

const METHODS = 'post';

const UAA_PREFIX = '/api-uaa/';
const COMPANY_PREFIX = '/api-company-backend/';
const MERCHANT_PREFIX = 'merchant-backend-center/';
const USER_PREFIX = '/api-user/';
const GAME_PREFIX = '/game-api-center/';

export const postpreLogin = makeRequest<any, Request_API.loginParams>({
    url: UAA_PREFIX + 'oauth/validate/prelogin',
    method: METHODS,
});
export const post2FALogin = makeRequest<any, Request_API.loginParams>({
    url: UAA_PREFIX + 'oauth/validate/2FAValidate',
    method: METHODS,
});

export const postResetPasswordCompanyAdmin = makeRequest<null, Request_API.ResetPasswordParams>({
    url: COMPANY_PREFIX + 'backend/user/password',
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

export const postOperationLogs = makeRequest<Request_API.menuResult[]>({
    url: MERCHANT_PREFIX + 'merchant/operationLogList',
    method: METHODS,
});

export const postmenuSaveOrUpdate = makeRequest<null, Request_API.menuSaveOrUpdateParams>({
    url: USER_PREFIX + 'menus/saveOrUpdate',
    method: METHODS,
});

export const postgeneralControlWalletSaveOrUpdate = makeRequest<null, Request_API.saveGeneralControlWalletParams>({
    url: MERCHANT_PREFIX + 'merchantWallet/editWallet',
    method: METHODS,
});

export const postfindWhiteListIps = makeRequest<Request_API.ipWhitelistResult, Request_API.ipParams>({
    url: COMPANY_PREFIX + 'ipList/whiteListIps',
    method: METHODS,
});

export const postSaveIp = makeRequest<null, Request_API.saveIPParams>({
    url: COMPANY_PREFIX + 'ipList/addWhiteListIp',
    method: METHODS,
});

export const postfindSysLanguageList = makeRequest<Request_API.pageType<Request_API.sysLanguageListRes[]>, Request_API.sysLanguageListParams>({
    url: COMPANY_PREFIX + 'language/list',
    method: METHODS,
});

export const postaddSysLanguage = makeRequest<null, Partial<Request_API.saveSysLanguageParams>>({
    url: COMPANY_PREFIX + 'language/add',
    method: METHODS,
});

export const postupdateSysLanguage = makeRequest<null, Partial<Request_API.saveSysLanguageParams>>({
    url: COMPANY_PREFIX + 'language/update',
    method: METHODS,
});

export const postfindAllCurrencies = makeRequest<Request_API.pageType<Request_API.allCurrenciesRes[]>, Request_API.currencyListParams>({
    url: COMPANY_PREFIX + 'currency/list',
    method: METHODS,
});

export const postaddCurrency = makeRequest<null, Partial<Request_API.saveCurrencyParams>>({
    url: COMPANY_PREFIX + 'currency/add',
    method: METHODS,
});

export const postsaveUpdateUser = makeRequest<null, any>({
    url: USER_PREFIX + 'users/saveOrUpdate',
    method: METHODS,
});
export const postsaveUpdateMerchantAdmin = makeRequest<null, any>({
    url: COMPANY_PREFIX + 'merchant/admin/saveMerchantAdmin',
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

export const postViewLanguageMapping = makeRequest<Request_API.viewLanguageMappingParams, Request_API.viewLanguageMappingParams>({
    url: COMPANY_PREFIX + 'company/merchant/viewLanguageMapping',
    method: METHODS,
});

export const postaddLanguageMapping = makeRequest<null, Partial<Request_API.saveLanguageMappingParams>>({
    url: COMPANY_PREFIX + 'company/merchant/addOrEditLanguageMapping',
    method: METHODS,
});

export const postViewCurrencyMapping = makeRequest<Request_API.viewCurrencyMappingRes, Request_API.viewCurrencyMappingParams>({
    url: COMPANY_PREFIX + 'company/merchant/viewCurrencyMapping',
    method: METHODS,
});
export const postaddCurrencyMapping = makeRequest<null, Request_API.saveCurrencyMappingParams>({
    url: COMPANY_PREFIX + 'company/merchant/addCurrencyMapping',
    method: METHODS,
});
export const postaddMerchant = makeRequest<Request_API.addMerchantRes, Partial<Request_API.saveMerchantParams>>({
    url: COMPANY_PREFIX + 'company/merchant/addMerchant',
    method: METHODS,
});

export const postfindSysMultipleLanguageList = makeRequest<
    Request_API.pageType<Request_API.sysLanguageListRes[]>,
    Request_API.findSysMultipleLanguageListParams
>({
    url: COMPANY_PREFIX + 'multiple/language/list',
    method: METHODS,
});

export const postaddSysMultipleLanguage = makeRequest<null, Partial<Request_API.addSysMultipleLanguageParams[]>>({
    url: COMPANY_PREFIX + 'multiple/language/add',
    method: METHODS,
});
export const postupdateSysMultipleLanguage = makeRequest<null, Partial<Request_API.addSysMultipleLanguageParams[]>>({
    url: COMPANY_PREFIX + 'multiple/language/update',
    method: METHODS,
});

export const postqueryMerchantWalletPage = makeRequest<Request_API.merchantListRes, Request_API.roleResultParams>({
    url: MERCHANT_PREFIX + '/merchantWallet/queryMerchantWalletPage',
    method: METHODS,
});

export const postqueryGameListForMerchant = makeRequest<any, any>({
    url: GAME_PREFIX + 'game/queryGameListPage',
    method: METHODS,
});

export const postsaveEventActivity = makeRequest<null, Request_API.saveEventActivityParams>({
    url: COMPANY_PREFIX + 'activity/addEventActivity',
    method: METHODS,
});

export const getMerchantConfigurationList = makeRequest<Request_API.MerchantConfigurationListRes>({
    url: COMPANY_PREFIX + 'gameVenueConfiguration/list',
    method: METHODS,
});
export const postfindAllGameVenue = makeRequest<Request_API.GameVenue[]>({
    url: MERCHANT_PREFIX + 'gameVenue/queryGameVenueList',
    method: METHODS,
});

export const batchSaveOrUpdateGameVenueConfiguration = makeRequest<Request_API.pageType<Request_API.GameVenue>>({
    url: COMPANY_PREFIX + 'gameVenueConfiguration/batchSaveOrUpdate',
    method: METHODS,
});

export const gameVenueSave = makeRequest<null, Request_API.GameVenue>({
    url: COMPANY_PREFIX + 'gameVenue/add',
    method: METHODS,
});

export const getGameVenueList = makeRequest<Request_API.pageType<Request_API.GameVenue[]>>({
    url: MERCHANT_PREFIX + 'gameVenue/queryGameVenuePage',
    method: METHODS,
});

export const getAllGameCategoryList = makeRequest<Request_API.GameCategory[]>({
    url: COMPANY_PREFIX + 'gameCategory/queryList',
    method: METHODS,
});

export const getGameList = makeRequest<Request_API.pageType<Request_API.Game[]>>({
    url: MERCHANT_PREFIX + 'game/queryMerchantListPage',
    method: METHODS,
});

export const gameSave = makeRequest<null, Request_API.Game>({
    url: COMPANY_PREFIX + 'game/add',
    method: METHODS,
});

export const getGameCategoryList = makeRequest<Request_API.pageType<Request_API.GameCategory[]>>({
    url: COMPANY_PREFIX + 'gameCategory/queryListPage',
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

export const postsaveOrUpdateActivity = makeRequest<null, Partial<Request_API.saveActivityParams>>({
    url: COMPANY_PREFIX + 'merchantActivity/saveOrUpdateActivity',
    method: METHODS,
});

export const postaddSmsChannel = makeRequest<null, Partial<Request_API.saveSMSChannelParams>>({
    url: COMPANY_PREFIX + 'smsChannel/addSmsChannel',
    method: METHODS,
});
export const postupdateSmsChannel = makeRequest<null, Partial<Request_API.saveSMSChannelParams>>({
    url: COMPANY_PREFIX + 'smsChannel/updateSmsChannel',
    method: METHODS,
});

export const postupdateSmsChannelStatus = makeRequest<null, Request_API.statusParams>({
    url: COMPANY_PREFIX + 'smsChannel/updateSmsChannelStatus',
    method: METHODS,
});

export const postupdatePayerStatus = makeRequest<null, Partial<Request_API.statusParams>>({
    url: COMPANY_PREFIX + 'company/payer/updateStatus',
    method: METHODS,
});

export const postqueryGameVenueList = makeRequest<Request_API.pageType<Request_API.queryGameVenueListRes[]>>({
    url: GAME_PREFIX + 'gameVenue/queryGameVenueList',
    method: METHODS,
});

export const postsaveUpdatePayer = makeRequest<null, Partial<Request_API.saveUpdatePayerParams>>({
    url: COMPANY_PREFIX + 'company/payer/saveUpdatePayer',
    method: METHODS,
});
export const postsaveUpdatePaymentChannel = makeRequest<null, Partial<Request_API.saveUpdatePaymentChannelParams>>({
    url: COMPANY_PREFIX + 'company/merchant/payment/channel/saveOrUpdate',
    method: METHODS,
});

export const postaddOrUpdateSmsChannelConfig = makeRequest<null, Partial<Request_API.saveLanguageMappingParams>>({
    url: COMPANY_PREFIX + 'smsChannelConfig/addOrUpdateSmsChannelConfig',
    method: METHODS,
});

export const postverificationCodes = makeRequest<Request_API.pageType<Request_API.FindAllPaymentChannelRes[]>, any>({
    url: COMPANY_PREFIX + 'smsChannelConfig/listVerificationCodes',
    method: METHODS,
});

export const postsaveTemplate = makeRequest<Request_API.pageType<Request_API.FindAllPaymentChannelRes[]>, Request_API.saveTemplateParams>({
    url: MERCHANT_PREFIX + 'active/template/save',
    method: METHODS,
});

export const postqueryBettingRecords = makeRequest<Request_API.pageType<Request_API.Game[]>>({
    url: MERCHANT_PREFIX + 'gameBetRecord/queryListPage',
    method: METHODS,
});
export const postqueryAbnormalRecords = makeRequest<Request_API.pageType<Request_API.Game[]>>({
    url: MERCHANT_PREFIX + 'gameBetAbnormalRecord/queryListPage',
    method: METHODS,
});
export const postquerygameVenuDropDown = makeRequest<any, any>({
    url: MERCHANT_PREFIX + '/gameVenue/queryGameVenueList',
    method: METHODS,
});
export const postquerygameCategoryDropDown = makeRequest<any, any>({
    url: MERCHANT_PREFIX + '/game/queryGameCategoryList',
    method: METHODS,
});
