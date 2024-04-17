import makeRequest from '../request';

const METHODS = 'post';

const UAA_PREFIX = '/api-uaa/';
const COMPANY_PREFIX = '/api-company-backend/';
const MERCHANT_PREFIX = 'merchant-backend-center/';
const AGENT_PREFIX = 'agent-backend-center/';
const USER_PREFIX = '/api-user/';
const GAME_PREFIX = '/game-api-center/';
const MEMBER_PREFIX = 'member-backend/';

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

export const postfindSysLanguageList = makeRequest<Request_API.sysLanguageListRes>({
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

export const postqueryMerchantWalletPage = makeRequest<Request_API.merchantListRes, Request_API.roleResultParams>({
    url: MERCHANT_PREFIX + 'merchantWallet/queryMerchantWalletPage',
    method: METHODS,
});

export const postqueryGameListBasedonVenue = makeRequest<any, any>({
    url: MERCHANT_PREFIX + 'game/queryGameList',
    method: METHODS,
});

//查询游戏下拉列表
export const getGameVenueList = makeRequest<Request_API.pageType<Request_API.GameVenue[]>>({
    url: MERCHANT_PREFIX + 'gameVenue/queryGameVenuePage',
    method: METHODS,
});

export const getGameList = makeRequest<Request_API.pageType<Request_API.Game[]>>({
    url: MERCHANT_PREFIX + 'game/queryMerchantListPage',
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

export const postqueryBettingRecords = makeRequest<Request_API.pageType<Request_API.Game[]>>({
    url: MERCHANT_PREFIX + 'gameBetRecord/queryListPage',
    method: METHODS,
});
export const postqueryAbnormalRecords = makeRequest<Request_API.pageType<Request_API.Game[]>>({
    url: MERCHANT_PREFIX + 'gameBetAbnormalRecord/queryListPage',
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

export const postsaveapplicationSetting = (endpoint: string) => {
    return makeRequest<any, any>({
        url: MERCHANT_PREFIX + 'application/setting/' + endpoint,
        method: METHODS,
    });
};

export const postfindWhiteListIps = makeRequest<Request_API.ipBlacklistResult, Request_API.ipParams>({
    url: MERCHANT_PREFIX + 'merchant/ipLists',
    method: METHODS,
});
export const postauditOrderById = makeRequest<null, Request_API.updateAuditOrderByIdParams>({
    url: MERCHANT_PREFIX + 'gameBetAbnormalRecord/auditOrderById',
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

export const createBankChannelSetting = makeRequest<null, Request_API.Bank>({
    url: MERCHANT_PREFIX + 'bankChannelSettings/createBankChannelSettings',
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

export const payerList = makeRequest<Request_API.Payer, Request_API.PayerSearchParams>({
    url: MERCHANT_PREFIX + 'payerManager/list',
    method: METHODS,
});

export const updatePayerStatus = makeRequest<null, Request_API.Payer>({
    url: MERCHANT_PREFIX + 'payerManager/edit',
    method: METHODS,
});

export const onlineDepositTypeList = makeRequest<Request_API.PaymentType, Request_API.PaymentTypeSearchParams>({
    url: MERCHANT_PREFIX + 'onlineDepositTypeManager/list',
    method: METHODS,
});

export const depositTabList = makeRequest<Request_API.DepositTab, Request_API.DepositTabSearchParams>({
    url: MERCHANT_PREFIX + 'depositTabConfig/list',
    method: METHODS,
});

export const updateDepositTab = makeRequest<null, Request_API.DepositTab>({
    url: MERCHANT_PREFIX + 'depositTabConfig/edit',
    method: METHODS,
});

export const updateDepositTabStatus = makeRequest<null, Request_API.DepositTab>({
    url: MERCHANT_PREFIX + 'depositTabConfig/editStatus',
    method: METHODS,
});

export const saveOrUpdateDepositType = makeRequest<null, Request_API.PaymentType>({
    url: MERCHANT_PREFIX + 'onlineDepositTypeManager/edit',
    method: METHODS,
});

export const depositChannelList = makeRequest<Request_API.PaymentType, Request_API.PaymentTypeSearchParams>({
    url: MERCHANT_PREFIX + 'depositChannelManager/list',
    method: METHODS,
});

export const saveOrUpdateDepositChannel = makeRequest<null, Request_API.PaymentType>({
    url: MERCHANT_PREFIX + 'depositChannelManager/edit',
    method: METHODS,
});

export const editDepositChannelStatus = makeRequest<null, Request_API.PaymentType>({
    url: MERCHANT_PREFIX + 'depositChannelManager/editStatus',
    method: METHODS,
});

export const payoutChannelList = makeRequest<Request_API.PaymentType, Request_API.PaymentTypeSearchParams>({
    url: COMPANY_PREFIX + 'payout/channel/list',
    method: METHODS,
});

export const addPayoutChannel = makeRequest<null, Request_API.PaymentType>({
    url: COMPANY_PREFIX + 'payout/channel/add',
    method: METHODS,
});

export const updatePayoutChannel = makeRequest<null, Request_API.PaymentType>({
    url: COMPANY_PREFIX + 'payout/channel/update',
    method: METHODS,
});

export const changeStatusOfOnlineDepositType = makeRequest<null, Request_API.PaymentType>({
    url: MERCHANT_PREFIX + 'onlineDepositTypeManager/editStatus',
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

/**
 * VIP更新多项配置数据
 */
export const updateVipManagementConfig = makeRequest<Request_API.vipManagementConfigPutRes>({
    url: MERCHANT_PREFIX + 'merchant/vip/management/configuration',
    method: METHODS,
});

export const postOperationLogPageDropdown = makeRequest<any>({
    url: MERCHANT_PREFIX + 'merchant/operationLogDropdown',
    method: METHODS,
});

export const queryAgentOverflowGetAll = makeRequest<Request_API.GetAllAgentOverflowListingRes, Request_API.GetAllAgentOverflowListingParams>({
    url: AGENT_PREFIX + 'agent/overflow/getAll',
    method: METHODS,
});

export const postonlineWithdrawalAccountManagement = makeRequest<
    Request_API.OnlineWithdrawalAccountManagementRes,
    Request_API.OnlineWithdrawalAccountManagementParams
>({
    url: MERCHANT_PREFIX + 'financiaOffline/onlineWithdrawalAccountManagement',
    method: METHODS,
});

//三方账号查询
export const queryMemberThirdAccountList = makeRequest<any>({
    url: MEMBER_PREFIX + '/merchant/member/third/account/list',
    method: METHODS,
});

//会员列表查询
export const queryMemberList = makeRequest({
    url: MERCHANT_PREFIX + 'merchant/member/list',
    method: METHODS,
});
//修改会员状态
export const updateMemberStatus = makeRequest({
    url: MEMBER_PREFIX + 'merchant/member/modify/status',
    method: METHODS,
});
//新增会员
export const addMember = makeRequest({
    url: MEMBER_PREFIX + 'merchant/member/add',
    method: METHODS,
});
//编辑会员
export const updateMember = makeRequest({
    url: MEMBER_PREFIX + 'merchant/member/edit',
    method: METHODS,
});
//重置提现密码
export const resetMemberWithdrawPasswrod = makeRequest({
    url: MEMBER_PREFIX + 'merchant/member/reset/withdraw/password',
    method: METHODS,
});
//会员转移
export const memberTransfer = makeRequest({
    url: MEMBER_PREFIX + 'merchant/member/transfer',
    method: METHODS,
});
export const postupdateFinanciaOfflineDisbursement = makeRequest<null, Request_API.UpdateFinanciaOfflineDisbursementParams>({
    url: MERCHANT_PREFIX + 'financiaOffline/updateFinanciaOfflineDisbursement',
    method: METHODS,
});
export const postgetAllAgentOverflowAuditListing = makeRequest<
    Request_API.GetAllAgentOverflowAuditListingRes,
    Request_API.GetAllAgentOverflowAuditListingParams
>({
    url: AGENT_PREFIX + 'agent/overflow/audit/getAllAgentAuditLog',
    method: METHODS,
});

export const postgetAllQuota = makeRequest<Request_API.GetAllQuotaRes, Request_API.GetAllQuotaParams>({
    url: AGENT_PREFIX + 'agent/quota/getAllQuota',
    method: METHODS,
});

export const findAllFinanciaOfflineDisbursement = makeRequest<Request_API.Disbursement, Request_API.DisbursementSearchParams>({
    url: MERCHANT_PREFIX + 'financiaOffline/findAllFinanciaOfflineDisbursement',
    method: METHODS,
});

export const postgetAgentAccountChangesStatement = makeRequest<
    Request_API.GetAgentAccountChangesStatementParams,
    Request_API.GetAgentAccountChangesStatementRes
>({
    url: AGENT_PREFIX + 'agent/transaction/getAgentAccountChangesStatement',
    method: METHODS,
});

export const posfindMerchanAgenttList = makeRequest<Request_API.FindMerchanAgenttListRes, Request_API.FindMerchanAgenttListParams>({
    url: MERCHANT_PREFIX + 'agentRelationships/findMerchanAgenttList',
    method: METHODS,
});
export const postsaveAgentRelationship = makeRequest<null, Request_API.SaveAgentRelationshipParams>({
    url: MERCHANT_PREFIX + 'agentRelationships/save',
    method: METHODS,
});
export const postsaveAgentCommissionRate = makeRequest<null, Request_API.SaveAgentCommissionRateParams>({
    url: MERCHANT_PREFIX + 'agentCommissionConfig/saveAgentCommissionRate',
    method: METHODS,
});
export const posttransferAgent = makeRequest<null, Request_API.TransferAgentParams>({
    url: MERCHANT_PREFIX + 'agentRelationships/transferAgent',
    method: METHODS,
});

//会员详情-》基本信息
export const queryBaseInfo = makeRequest({
    url: MERCHANT_PREFIX + 'membershipDetails/basicInformation',
    method: METHODS,
});

//会员详情-资金信息
export const queryFundingInfo = makeRequest({
    url: MERCHANT_PREFIX + 'membershipDetails/fundingInformation',
    method: METHODS,
});
//会员详情-推广数据
export const querPromotionInfo = makeRequest({
    url: MERCHANT_PREFIX + 'membershipDetails/promotionalData',
    method: METHODS,
});

//会员详情-银行卡列表
export const querBankCardList = makeRequest({
    url: MERCHANT_PREFIX + 'membershipDetails/bankCardList',
    method: METHODS,
});

//会员详情-虚拟币地址列表
export const queryVirtualCoinList = makeRequest({
    url: MERCHANT_PREFIX + 'membershipDetails/virtualCoinList',
    method: METHODS,
});

//会员详情-会员银行卡列表
export const queryMemberBankList = makeRequest({
    url: MERCHANT_PREFIX + 'membershipDetails/bankCardInformation',
    method: METHODS,
});

//异常游戏投注列表分页查询
export const gameBetAbnormalRecordQueryListPage = makeRequest({
    url: MERCHANT_PREFIX + 'gameBetAbnormalRecord/queryListPage',
    method: METHODS,
});
//异常订单审核操作
export const gameBetAbnormalRecordAuditOrderById = makeRequest({
    url: MERCHANT_PREFIX + 'gameBetAbnormalRecord/auditOrderById',
    method: METHODS,
});
//分页查询会员反查列表
export const memberCheckSelectMemberCheckPage = makeRequest<any, Request_API.memberCheckParams>({
    url: MERCHANT_PREFIX + 'memberCheck/selectMemberCheckPage',
    method: METHODS,
});
//分页查询代理提现记录
export const queryFindAllFinancialWithdrawalDisbursement = makeRequest({
    url: MERCHANT_PREFIX + 'financiaOffline/findAllFinancialWithdrawalDisbursement',
    method: METHODS,
});

//代理提现管理-》解/锁单
export const updateAgentWithdrawalLock = makeRequest({
    url: MERCHANT_PREFIX + 'financiaOffline/lockOrUnlockWithdrawalOrders',
    method: METHODS,
});

//代理提现管理-审核
export const updateAgentWithdrawalAudit = makeRequest({
    url: MERCHANT_PREFIX + 'financiaOffline/approveOrRejectWithdrawalOrders',
    method: METHODS,
});

//代理综合报表列表
export const queryAgentReportDailyList = makeRequest({
    url: MERCHANT_PREFIX + 'merchant/agent/report/daily/list',
    method: METHODS,
});

//每日结算明细
export const queryDailySettlementDetails = makeRequest({
    url: MERCHANT_PREFIX + 'merchant/agent/report/daily/detail',
    method: METHODS,
});
//代理中心-》三层代理-》操作记录
export const queryMerchantAgentOperationList = makeRequest({
    url: MERCHANT_PREFIX + 'merchant/agent/operationList',
    method: METHODS,
});
export const postagentCommissionsStatement = makeRequest({
    url: AGENT_PREFIX + 'agent/commission/list',
    method: METHODS,
});

//会员溢出申请审核-》更新锁单状态
export const updateAgentOverflowLocked = makeRequest({
    url: AGENT_PREFIX + 'agent/overflow/locked/update',
    method: METHODS,
});
//会员溢出审核
export const updateAgentOverflowAction = makeRequest({
    url: AGENT_PREFIX + 'agent/overflow/action/update',
    method: METHODS,
});
//人人贷分页查询
export const queryRenrendai = makeRequest<Request_API.queryListAgencyPageResult, Request_API.queryListAgencyPageParams>({
    url: MERCHANT_PREFIX + 'merchant/report/queryListAgencyPage',
    method: METHODS,
});

export const postagentSubordinateCommissions = makeRequest({
    url: AGENT_PREFIX + 'agent/commission/subordinate/list',
    method: METHODS,
});

//代理中心-》无限代理-》获取代理列表
export const queryAgentGetAll = makeRequest({
    url: AGENT_PREFIX + 'agent/getAll',
    method: METHODS,
});
export const postgetBankCardManagement = makeRequest<Request_API.GetBankCardManagementRes, Request_API.GetBankCardManagementParams>({
    url: MERCHANT_PREFIX + 'bankCardManagement/getBankCardManagement',
    method: METHODS,
});

//获取代理treeDatas
export const queryAgentTreeDatas = makeRequest({
    url: AGENT_PREFIX + 'agent/get/subordinates/name',
    method: METHODS,
});

//新增代理
export const addAgent = makeRequest({
    url: AGENT_PREFIX + 'agent/saveOrUpdate',
    method: METHODS,
});

export const postsynchronizeAgentData = makeRequest({
    url: AGENT_PREFIX + 'agent/deposit/audit/synchronize',
    method: METHODS,
});

//调整上级-调整保证金-调整佣金比例
export const updateAgentConfig = makeRequest({
    url: AGENT_PREFIX + 'agent/config/update',
    method: METHODS,
});
