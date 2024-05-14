import makeRequest from '../request';

const METHODS = 'get';
const MERCHANT_PREFIX = 'merchant-backend-center/';
const USER_PREFIX = 'merchant-backend-center/';
const PREFIX = 'merchant-backend-center/';
const MEMBER_PREFIX = 'merchant-backend-center/';
const AGENT_PREFIX = 'merchant-backend-center/';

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

export const getapplicationSetting = makeRequest<Request_API.PlatformSettingRes[]>({
    url: MERCHANT_PREFIX + 'application/setting',
    method: METHODS,
});

export const postMerchantVipManagementLanguages = makeRequest<Request_API.MerchantVipManagementLanguages[]>({
    url: MERCHANT_PREFIX + 'merchant/vip/management/languages',
    method: METHODS,
});

export const getfindAllUserDevices = makeRequest<Request_API.merchantListRes, Request_API.roleResultParams>({
    url: MERCHANT_PREFIX + 'login/device/findAll',
    method: METHODS,
});

export const getfindAllContact = (deviceid: string) => {
    return makeRequest<Request_API.pageType<Request_API.addMerchantRes[]>>({
        url: MERCHANT_PREFIX + `login/device/findAllContact/${deviceid}`,
        method: METHODS,
    })();
};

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
export const getVipManageconfig = makeRequest<Request_API.getVipManageconfigRes>({
    url: MERCHANT_PREFIX + 'merchant/vip/management/configuration',
    method: METHODS,
});

export const getBankChannelSettings = makeRequest<Request_API.pageType<Request_API.Bank>>({
    url: MERCHANT_PREFIX + 'bankChannelSettings/getBankChannelSettingsByCriteria',
    method: METHODS,
});

export const getBankCardManagement = makeRequest<Request_API.pageType<Request_API.Bank>>({
    url: MERCHANT_PREFIX + 'bankCardManagement/getBankCardManagementByCriteria',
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

//游戏钱包
export const queryMemberGameWallet = makeRequest({
    url: MEMBER_PREFIX + 'merchant/member/game/wallet',
});

//游戏余额
export const queryMemberGameWalletBalance = makeRequest({
    url: MEMBER_PREFIX + 'merchant/member/game/wallet/balance',
});

//查询商户下基层代理信息
export const queryMerchantAgentList = makeRequest({
    url: MERCHANT_PREFIX + 'merchant/member/basic/agent/list',
});

//打码清零
export const memberClearTurnover = (memberId: number) => {
    return makeRequest<any>({
        url: MEMBER_PREFIX + `merchant/member/clear/turnover/${memberId}`,
        method: METHODS,
    })();
};
//解绑银行卡实名认证
export const memberUnbundleRealName = (memberId: number) => {
    return makeRequest<any>({
        url: MEMBER_PREFIX + `merchant/member/unbundle/real/name/${memberId}`,
        method: METHODS,
    })();
};

//重置登录密码
export const memberResetLoginPassword = (memberId: number) => {
    return makeRequest<any>({
        url: MEMBER_PREFIX + `merchant/member/reset/login/password/${memberId}`,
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

export const getAgentRelationshipDropdownVo = (type: number | string) => {
    return makeRequest<Request_API.GetAgentRelationshipDropdownVoRes[]>({
        url: MERCHANT_PREFIX + 'agentRelationships/getAgentRelationshipDropdownVo?agentLevel=' + type,
        method: METHODS,
    })();
};

export const getAgentCommissionRate = (id: number) => {
    return makeRequest<Request_API.SaveAgentCommissionRateParams[]>({
        url: MERCHANT_PREFIX + `agentCommissionConfig/getAgentCommissionRate/${id}`,
        method: METHODS,
    })();
};

export const getexportExcelAgentComission = makeRequest<null, Request_API.AgentCommissionsParams>({
    url: AGENT_PREFIX + 'agent/commission/exportExcel',
    method: METHODS,
    isExport: true,
});

export const getExportAgentAccountChangesStatement = makeRequest<null, Request_API.GetAgentAccountChangesStatementRes>({
    url: AGENT_PREFIX + 'agent/transaction/exportExcel',
    method: METHODS,
    isExport: true,
});
export const getexportDepositReport = makeRequest<Request_API.GetDepositListParams, null>({
    url: AGENT_PREFIX + 'agent/deposit/audit/export',
    method: METHODS,
    isExport: true,
});
export const getDepositList = makeRequest<Request_API.GetDepositListParams, Request_API.GetDepositListRes>({
    url: AGENT_PREFIX + 'agent/deposit/audit/enquiry',
    method: METHODS,
});
export const getfindRolesForMerchantId = makeRequest({
    url: USER_PREFIX + 'findRolesForMerchantId',
    method: METHODS,
});

//按代理账号查询tree
export const queryTreeAgentAccountName = makeRequest({
    url: AGENT_PREFIX + 'agent/search/accountName',
    method: METHODS,
});

//获取社交类型列表
export const querySocialAccountList = makeRequest({
    url: MERCHANT_PREFIX + 'merchant/master/socialAccount/list',
    method: METHODS,
});

//
export const queryAgentWithdrawalsDetails = (agentId: number) => {
    return makeRequest({
        url: MERCHANT_PREFIX + `merchant/master/socialAccount/list/${agentId}`,
        method: METHODS,
    });
};
