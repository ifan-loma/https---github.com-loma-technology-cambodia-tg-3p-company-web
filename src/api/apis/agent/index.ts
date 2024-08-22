import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/';

//分页查询商户代理列表
export const queryPageAgentList = makeRequest({
    url: PREFIX + 'agentRelationships/findMerchanAgenttList',
    method: 'post',
});

//新增代理 - Save Agent
export const addAgent = makeRequest({
    url: PREFIX + 'agent/save',
    method: 'post',
});

//代理模型 - Proxy Mode
export const queryProxyMode = makeRequest({
    url: PREFIX + 'agent/proxyMode',
    method: 'get',
});

//更新代理人用户状态
export const updateAgentStatus = makeRequest({
    url: PREFIX + 'agentRelationships/updateStatus',
    method: 'put',
});

//重置代理人用户密码 -- Reset agent user password
export const resetAgentPassword = makeRequest({
    url: PREFIX + 'agent/reset/password',
    method: 'put',
});

//重置谷歌验证码 -- Reset Google Authenticator
export const resetAgentGoogleCode = makeRequest({
    url: PREFIX + 'agentRelationships/resetGoogle',
    method: 'put',
});
