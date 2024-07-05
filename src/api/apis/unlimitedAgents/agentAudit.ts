import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/merchant/';

export const postgetAllAgentOverflowAuditListing = makeRequest<
    Request_API.GetAllAgentOverflowAuditListingRes,
    Request_API.GetAllAgentOverflowAuditListingParams
>({
    url: PREFIX + 'agent/overflow/audit/getAllAgentAuditLog',
    method: 'post',
});

export const putupdateAgentAuditLog = makeRequest<null, Request_API.UpdateAgentAuditLogParams>({
    url: PREFIX + 'agent/overflow/audit/updateAgentAuditLog',
    method: 'put',
});
