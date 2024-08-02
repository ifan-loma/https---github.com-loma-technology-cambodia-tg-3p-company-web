import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/';

//分页查询商户代理列表
export const queryPageAgentList = makeRequest<Request_API.pageType<Request_API.Game[]>>({
    url: PREFIX + 'agentRelationships/findMerchanAgenttList',
    method: 'post',
});
