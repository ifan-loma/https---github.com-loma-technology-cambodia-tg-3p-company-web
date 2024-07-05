import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/merchant/';

export const deleteAgent = ({ params }) =>
    makeRequest<{}>({
        url: PREFIX + `agentRelationships/delete?userId=${params.userId}&id=${params.id}`,
        method: 'delete',
    })();

export const getAgentCommissionRate = (id: number) => {
    return makeRequest<Request_API.SaveAgentCommissionRateParams[]>({
        url: PREFIX + `agentCommissionConfig/getAgentCommissionRate/${id}`,
        method: 'get',
    })();
};

export const posfindMerchanAgenttList = makeRequest<Request_API.FindMerchanAgenttListRes, Request_API.FindMerchanAgenttListParams>({
    url: PREFIX + 'agentRelationships/findMerchanAgenttList',
    method: 'post',
});

export const putresetGoogleAgent = (userId: number) =>
    makeRequest<null>({
        url: PREFIX + 'agentRelationships/resetGoogle?userId=' + userId,
        method: 'put',
    })();

export const putresetPasswordAgent = (userId: number) =>
    makeRequest<null>({
        url: PREFIX + 'agentRelationships/updateAgentPassword?userId=' + userId,
        method: 'put',
    })();

export const putupdateGoogleVerificationCodeAgent = ({ params }) =>
    makeRequest<null>({
        url:
            PREFIX +
            'agentRelationships/updateGoogleVerificationCode?userId=' +
            params.userId +
            '&googleVerificationCodeStatus=' +
            params.twoFaEnabled,
        method: 'put',
    })();

export const putupdateStatusAgent = makeRequest<null>({
    url: PREFIX + 'agentRelationships/updateStatus',
    method: 'put',
});

export const postsaveAgentCommissionRate = makeRequest<null, Request_API.SaveAgentCommissionRateParams>({
    url: PREFIX + 'agentCommissionConfig/saveAgentCommissionRate',
    method: 'post',
});

export const getAgentRelationshipDropdownVo = (type: number | string) => {
    return makeRequest<Request_API.GetAgentRelationshipDropdownVoRes[]>({
        url: PREFIX + 'agentRelationships/getAgentRelationshipDropdownVo?agentLevel=' + type,
        method: 'get',
    })();
};

export const postsaveAgentRelationship = makeRequest<null, Request_API.SaveAgentRelationshipParams>({
    url: PREFIX + 'agentRelationships/save',
    method: 'post',
});

export const posttransferAgent = makeRequest<null, Request_API.TransferAgentParams>({
    url: PREFIX + 'agentRelationships/transferAgent',
    method: 'post',
});

export const putmobileAgentMerchant = makeRequest<null, Request_API.mobileAgentMerchantParams>({
    url: PREFIX + 'agentRelationships/mobileAgentMerchant',
    method: 'put',
});
