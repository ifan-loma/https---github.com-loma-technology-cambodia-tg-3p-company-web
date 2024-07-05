import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/merchant/';

//代理中心-》无限代理-》获取代理列表
export const queryAgentGetAll = makeRequest({
    url: PREFIX + 'agent/getAll',
    method: 'post',
});

//新增代理
export const addAgent = makeRequest({
    url: PREFIX + '/agent/saveOrUpdate',
    method: 'post',
});

//获取社交类型列表
export const querySocialAccountList = makeRequest({
    url: PREFIX + 'master/socialAccount/list',
    method: 'get',
});

//调整上级-调整保证金-调整佣金比例
export const updateAgentConfig = makeRequest({
    url: PREFIX + 'agent/config/update',
    method: 'post',
});

//获取代理treeDatas
export const queryAgentTreeDatas = makeRequest({
    url: PREFIX + 'agent/get/subordinates/name',
    method: 'post',
});

//按代理账号查询tree
export const queryTreeAgentAccountName = makeRequest({
    url: PREFIX + 'agent/search/accountName',
    method: 'get',
});
