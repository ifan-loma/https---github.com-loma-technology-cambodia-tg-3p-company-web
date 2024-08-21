import makeRequest from '@/api/request';

const PREFIX = '/merchant-backend-center/';

//商户直属会员列表 member list
export const queryDirecteMberList = makeRequest({
    url: PREFIX + 'merchant/direct/member/List',
    method: 'post',
});

//商户直属会员列表导出 member list
export const memberListExport = makeRequest({
    url: PREFIX + 'merchant/direct/member/List/exportExcel',
    method: 'post',
    isExport: true,
});

//商户团队会员列表 member list
export const queryTeamMemberList = makeRequest({
    url: PREFIX + 'merchant/team/member/List',
    method: 'post',
});

//商户团队会员列表导出 member list
export const teamMemberListExport = makeRequest({
    url: PREFIX + 'merchant/direct/member/List/exportExcel',
    method: 'post',
    isExport: true,
});

//新增/编辑会员
export const addOrEditMember = makeRequest({
    url: PREFIX + 'merchant/member/save',
    method: 'post',
});
//修改会员状态
export const updateMemberStatus = makeRequest({
    url: PREFIX + 'merchant/member/modify/status',
    method: 'post',
});

//校验会员名是否存在 true 存在 - false 不存在
export const isCheckMemberName = makeRequest({
    url: PREFIX + 'merchant/member/checkMemberName',
    method: 'get',
});

//国家列表查询 country list
export const queryCountryList = makeRequest({
    url: PREFIX + 'country/list',
    method: 'get',
});

//查询当前商户下所有代理
export const queryMerchantAgentList = makeRequest({
    url: PREFIX + 'agent/findAgentListByCo',
    method: 'get',
});

//重置提现密码 Reset withdrawal password
export const resetMemberWithdrawPasswrod = makeRequest({
    url: PREFIX + 'merchant/member/reset/withdraw/password',
    method: 'post',
});

export const getWithdrawalsList = makeRequest<Request_API.pageType<Request_API.WithdrawalsListRes[]>>({
    url: PREFIX + 'master/withdrawals/list',
    method: 'get',
});

//重置登录密码
export const memberResetLoginPassword = (memberId: number) => {
    return makeRequest<any>({
        url: PREFIX + `merchant/member/reset/login/password/${memberId}`,
        method: 'get',
    })();
};

//解绑银行卡实名认证
export const memberUnbundleRealName = (memberId: number) => {
    return makeRequest<any>({
        url: PREFIX + `merchant/member/unbundle/real/name/${memberId}`,
        method: 'get',
    })();
};
