import makeRequest from '../request';

const METHODS = 'post';

const UAA_PREFIX = '/api-uaa/';
const PREFIX = '/api-company-backend/';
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
    url: PREFIX + 'backend/user/password',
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
    url: PREFIX + 'loginLog/list',
    method: METHODS,
});

export const postOperationLogs = makeRequest<Request_API.menuResult[]>({
    url: PREFIX + 'operationLog/list',
    method: METHODS,
});

export const postmenuSaveOrUpdate = makeRequest<null, Request_API.menuSaveOrUpdateParams>({
    url: USER_PREFIX + 'menus/saveOrUpdate',
    method: METHODS,
});

export const postgeneralControlWalletSaveOrUpdate = makeRequest<null, Request_API.saveGeneralControlWalletParams>({
    url: PREFIX + 'generalControlWallet/saveOrUpdateGeneralControlWallet',
    method: METHODS,
});

export const postfindWhiteListIps = makeRequest<Request_API.ipWhitelistResult, Request_API.ipParams>({
    url: PREFIX + 'ipList/whiteListIps',
    method: METHODS,
});

export const postSaveIp = makeRequest<null, Request_API.saveIPParams>({
    url: PREFIX + 'ipList/addWhiteListIp',
    method: METHODS,
});

export const postfindSysLanguageList = makeRequest<Request_API.pageType<Request_API.sysLanguageListRes[]>, Request_API.sysLanguageListParams>({
    url: PREFIX + 'language/list',
    method: METHODS,
});

export const postaddSysLanguage = makeRequest<null, Partial<Request_API.saveSysLanguageParams>>({
    url: PREFIX + 'language/add',
    method: METHODS,
});

export const postupdateSysLanguage = makeRequest<null, Partial<Request_API.saveSysLanguageParams>>({
    url: PREFIX + 'language/update',
    method: METHODS,
});

export const postfindAllCurrencies = makeRequest<Request_API.pageType<Request_API.allCurrenciesRes[]>, Request_API.currencyListParams>({
    url: PREFIX + 'currency/list',
    method: METHODS,
});

export const postaddCurrency = makeRequest<null, Partial<Request_API.saveCurrencyParams>>({
    url: PREFIX + 'currency/add',
    method: METHODS,
});

export const postsaveUpdateUser = makeRequest<null, any>({
    url: USER_PREFIX + 'users/saveOrUpdate',
    method: METHODS,
});
export const postsaveUpdateMerchantAdmin = makeRequest<null, any>({
    url: PREFIX + 'merchant/admin/saveMerchantAdmin',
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
    url: PREFIX + 'company/merchant/viewLanguageMapping',
    method: METHODS,
});

export const postaddLanguageMapping = makeRequest<null, Partial<Request_API.saveLanguageMappingParams>>({
    url: PREFIX + 'company/merchant/addOrEditLanguageMapping',
    method: METHODS,
});

export const postViewCurrencyMapping = makeRequest<Request_API.viewCurrencyMappingRes, Request_API.viewCurrencyMappingParams>({
    url: PREFIX + 'company/merchant/viewCurrencyMapping',
    method: METHODS,
});
export const postaddCurrencyMapping = makeRequest<null, Request_API.saveCurrencyMappingParams>({
    url: PREFIX + 'company/merchant/addCurrencyMapping',
    method: METHODS,
});
export const postaddMerchant = makeRequest<Request_API.addMerchantRes, Partial<Request_API.saveMerchantParams>>({
    url: PREFIX + 'company/merchant/addMerchant',
    method: METHODS,
});

export const postfindSysMultipleLanguageList = makeRequest<
    Request_API.pageType<Request_API.sysLanguageListRes[]>,
    Request_API.findSysMultipleLanguageListParams
>({
    url: PREFIX + 'multiple/language/list',
    method: METHODS,
});

export const postaddSysMultipleLanguage = makeRequest<null, Partial<Request_API.addSysMultipleLanguageParams[]>>({
    url: PREFIX + 'multiple/language/add',
    method: METHODS,
});
export const postupdateSysMultipleLanguage = makeRequest<null, Partial<Request_API.addSysMultipleLanguageParams[]>>({
    url: PREFIX + 'multiple/language/update',
    method: METHODS,
});

export const postgeneralControlWalletList = makeRequest<Request_API.merchantListRes, Request_API.roleResultParams>({
    url: PREFIX + 'generalControlWallet/list',
    method: METHODS,
});

export const postqueryGameListForMerchant = makeRequest<any, any>({
    url: GAME_PREFIX + 'game/queryGameListPage',
    method: METHODS,
});

export const postsaveEventActivity = makeRequest<null, Request_API.saveEventActivityParams>({
    url: PREFIX + 'activity/addEventActivity',
    method: METHODS,
});

export const getMerchantConfigurationList = makeRequest<Request_API.MerchantConfigurationListRes>({
    url: PREFIX + 'gameVenueConfiguration/list',
    method: METHODS,
});
export const getfindAllGameVenue = makeRequest<Request_API.GameVenue[]>({
    url: PREFIX + 'gameVenue/queryGameVenueList',
    method: METHODS,
});

export const batchSaveOrUpdateGameVenueConfiguration = makeRequest<Request_API.pageType<Request_API.GameVenue>>({
    url: PREFIX + 'gameVenueConfiguration/batchSaveOrUpdate',
    method: METHODS,
});

export const gameVenueSave = makeRequest<null, Request_API.GameVenue>({
    url: PREFIX + 'gameVenue/add',
    method: METHODS,
});

export const getGameVenueList = makeRequest<Request_API.pageType<Request_API.GameVenue[]>>({
    url: PREFIX + 'gameVenue/queryGameVenuePage',
    method: METHODS,
});
// import { gameVenueDatas } from './mock';
// export const getGameVenueList = () => {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve({ code: 0, datas: gameVenueDatas, message: 'success' });
//         }, 2000);
//     });
// };

export const getAllGameCategoryList = makeRequest<Request_API.GameCategory[]>({
    url: PREFIX + 'gameCategory/queryList',
    method: METHODS,
});
// import { allGameCategoryDatas } from './mock';
// export const getAllGameCategoryList = () => {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve({ code: 0, datas: allGameCategoryDatas, message: 'success' });
//         }, 2000);
//     });
// };

export const getGameList = makeRequest<Request_API.pageType<Request_API.Game[]>>({
    url: PREFIX + 'game/queryGameListPage',
    method: METHODS,
});

export const gameSave = makeRequest<null, Request_API.Game>({
    url: PREFIX + 'game/add',
    method: METHODS,
});

export const getGameCategoryList = makeRequest<Request_API.pageType<Request_API.GameCategory[]>>({
    url: PREFIX + 'gameCategory/queryListPage',
    method: METHODS,
});

export const gameCategorySave = makeRequest<null, Request_API.GameCategory>({
    url: PREFIX + 'gameCategory/add',
    method: METHODS,
});

export const gameCategoryUpdate = makeRequest<null, Request_API.GameCategory>({
    url: PREFIX + 'gameCategory/update',
    method: METHODS,
});

export const postsaveOrUpdateActivity = makeRequest<null, Partial<Request_API.saveActivityParams>>({
    url: PREFIX + 'merchantActivity/saveOrUpdateActivity',
    method: METHODS,
});

export const postaddSmsChannel = makeRequest<null, Partial<Request_API.saveSMSChannelParams>>({
    url: PREFIX + 'smsChannel/addSmsChannel',
    method: METHODS,
});
export const postupdateSmsChannel = makeRequest<null, Partial<Request_API.saveSMSChannelParams>>({
    url: PREFIX + 'smsChannel/updateSmsChannel',
    method: METHODS,
});

export const postupdateSmsChannelStatus = makeRequest<null, Request_API.statusParams>({
    url: PREFIX + 'smsChannel/updateSmsChannelStatus',
    method: METHODS,
});

export const postupdatePayerStatus = makeRequest<null, Partial<Request_API.statusParams>>({
    url: PREFIX + 'company/payer/updateStatus',
    method: METHODS,
});

export const postqueryGameVenueList = makeRequest<Request_API.pageType<Request_API.queryGameVenueListRes[]>>({
    url: GAME_PREFIX + 'gameVenue/queryGameVenueList/v1',
    method: METHODS,
});

export const postsaveUpdatePayer = makeRequest<null, Partial<Request_API.saveUpdatePayerParams>>({
    url: PREFIX + 'company/payer/saveUpdatePayer',
    method: METHODS,
});
export const postsaveUpdatePaymentChannel = makeRequest<null, Partial<Request_API.saveUpdatePaymentChannelParams>>({
    url: PREFIX + 'company/merchant/payment/channel/saveOrUpdate',
    method: METHODS,
});

export const postaddOrUpdateSmsChannelConfig = makeRequest<null, Partial<Request_API.saveLanguageMappingParams>>({
    url: PREFIX + 'smsChannelConfig/addOrUpdateSmsChannelConfig',
    method: METHODS,
});

export const postverificationCodes = makeRequest<Request_API.pageType<Request_API.FindAllPaymentChannelRes[]>, any>({
    url: PREFIX + 'smsChannelConfig/listVerificationCodes',
    method: METHODS,
});
