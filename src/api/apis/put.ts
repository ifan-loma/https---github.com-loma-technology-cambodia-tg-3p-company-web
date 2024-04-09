/*
 * @Author: your name
 * @Date: 2024-03-02 16:15:00
 * @LastEditors: your name
 * @LastEditTime: 2024-03-27 09:12:38
 * @Description:
 * @FilePath: \kk-merchant-web-vue\src\api\apis\put.ts
 */
import makeRequest from '../request';

const METHODS = 'put';
const MERCHANT_PREFIX = 'merchant-backend-center/';
const AGENT_PREFIX = 'agent-backend-center/';
const BACKEND_PREFIX = '/api-company-backend/';
const USER_PREFIX = '/api-user/';
// const UAA_PREFIX = '/api-uaa/uaa/';

export const putupdateIP = makeRequest<null, Request_API.saveIPParams>({
    url: MERCHANT_PREFIX + 'merchant/updateWhiteListIp',
    method: METHODS,
});

export const putresetPassword = makeRequest<null, Request_API.ResetPasswordParams>({
    url: USER_PREFIX + 'users/resetPassword',
    method: METHODS,
});

export const putupdateCurrency = makeRequest<null, Partial<Request_API.saveCurrencyParams>>({
    url: BACKEND_PREFIX + 'currency/update',
    method: METHODS,
});
export const putchangePassword = makeRequest<null, Request_API.changePasswordParams>({
    url: USER_PREFIX + 'changePassword',
    method: METHODS,
});

export const putMerchantupdateStatus = makeRequest<null, Request_API.merchantStatusParams>({
    url: BACKEND_PREFIX + 'company/merchant/update/status',
    method: METHODS,
});

export const putupdateMerchant = makeRequest<any, Partial<Request_API.saveMerchantParams>>({
    url: BACKEND_PREFIX + 'company/merchant/updateMerchant',
    method: METHODS,
});
export const gameVenueUpdate = makeRequest<null, Request_API.GameVenue>({
    url: MERCHANT_PREFIX + 'gameVenue/update',
    method: METHODS,
});

export const gameUpdate = makeRequest<null, Request_API.Game>({
    url: MERCHANT_PREFIX + 'game/update',
    method: METHODS,
});

export const updateBankChannelSetting = ({ params }) =>
    makeRequest<Request_API.Bank>({
        url: MERCHANT_PREFIX + 'bankChannelSettings/updateBankChannelSettings/' + params.id,
        method: METHODS,
        params,
    })();

export const updateBankChannelManagement = ({ params }) =>
    makeRequest<Request_API.Bank>({
        url: MERCHANT_PREFIX + 'bankCardManagement/updateBankCardManagement/' + params.id,
        method: METHODS,
        params,
    })();
export const updateMerchantAnnouncementConfig = ({ params }) =>
    makeRequest<Request_API.merchantAnnouncementConfigSaveParams>({
        url: MERCHANT_PREFIX + 'merchantAnnouncementConfig/updateMerchantAnnouncementConfig/' + params.id,
        method: METHODS,
        params,
    })();

export const updateMerchantAnnouncementConfigStatus = ({ params }) =>
    makeRequest<Request_API.merchantAnnouncementConfigSaveParams>({
        url: MERCHANT_PREFIX + 'merchantAnnouncementConfig/loadingAndUnloadingInterface/' + params.id + '?status=' + params.status,
        method: METHODS,
    })();

export const vipManagementConfigPut = makeRequest<Request_API.configurations[]>({
    url: MERCHANT_PREFIX + 'merchant/vip/management/configuration',
    method: METHODS,
});
export const putupdateAgentAuditLog = makeRequest<null, Request_API.UpdateAgentAuditLogParams>({
    url: AGENT_PREFIX + 'agent/overflow/audit/updateAgentAuditLog',
    method: METHODS,
});

export const putresetPasswordAgent = (userId: number) =>
    makeRequest<null>({
        url: MERCHANT_PREFIX + 'agentRelationships/updateAgentPassword?userId=' + userId,

        method: METHODS,
    })();
export const putupdateGoogleVerificationCodeAgent = ({ params }) =>
    makeRequest<null>({
        url:
            MERCHANT_PREFIX +
            'agentRelationships/updateGoogleVerificationCode?userId=' +
            params.userId +
            '&googleVerificationCodeStatus=' +
            params.twoFaEnabled,
        method: METHODS,
    })();
export const putupdateStatusAgent = ({ params }) =>
    makeRequest<null>({
        url: MERCHANT_PREFIX + 'agentRelationships/updateStatus?userId=' + params.userId + '&status=' + params.status,
        method: METHODS,
    })();
export const putresetGoogleAgent = (userId: number) =>
    makeRequest<null>({
        url: MERCHANT_PREFIX + 'agentRelationships/resetGoogle?userId=' + userId,
        method: METHODS,
    })();
export const putupdateQuotaManagementPage = makeRequest<null, Partial<Request_API.GetAllQuotaRes>>({
    url: AGENT_PREFIX + 'agent/quota/updateDepositRatioAndAmount',
    method: METHODS,
});
export const putbatchReleaseCommission = makeRequest({
    url: AGENT_PREFIX + 'agent/commission/batchRelease',
    method: METHODS,
});
export const putcommissionOperation = makeRequest<null, Partial<Request_API.commissionOperationParams>>({
    url: AGENT_PREFIX + 'agent/commission/operation',
    method: METHODS,
});
export const putupdateByRemarks = makeRequest<null, Request_API.UpdateByBindingStatusParams>({
    url: MERCHANT_PREFIX + 'bankCardManagement/updateByRemarks',
    method: METHODS,
});
export const putupdateByCardStatus = makeRequest<null, Request_API.UpdateByBindingStatusParams>({
    url: MERCHANT_PREFIX + 'bankCardManagement/updateByCardStatus',
    method: METHODS,
});

export const putmobileAgentMerchant = makeRequest<null, Request_API.mobileAgentMerchantParams>({
    url: MERCHANT_PREFIX + 'agentRelationships/mobileAgentMerchant',
    method: METHODS,
});
