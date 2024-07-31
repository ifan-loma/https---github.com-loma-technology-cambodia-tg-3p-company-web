import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/';

//商户直属会员列表 member list
export const queryMemberList = makeRequest({
    url: PREFIX + 'merchant/direct/member/List',
    method: 'post',
});

//打码清零
export const memberClearTurnover = (memberId: number) => {
    return makeRequest<any>({
        url: PREFIX + `merchant/member/clear/turnover/${memberId}`,
        method: 'get',
    })();
};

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

//游戏钱包
export const queryMemberGameWallet = makeRequest({
    url: PREFIX + 'merchant/member/game/wallet',
    method: 'get',
});

//修改会员状态
export const updateMemberStatus = makeRequest({
    url: PREFIX + 'merchant/member/modify/status',
    method: 'post',
});

//新增会员
export const addMember = makeRequest({
    url: PREFIX + 'merchant/member/add',
    method: 'post',
});

//查询商户下基层代理信息
export const queryMerchantAgentList = makeRequest({
    url: PREFIX + 'merchant/member/basic/agent/list',
    method: 'get',
});

//编辑会员
export const updateMember = makeRequest({
    url: PREFIX + 'merchant/member/edit',
    method: 'post',
});

//游戏余额
export const queryMemberGameWalletBalance = makeRequest({
    url: PREFIX + 'merchant/member/game/wallet/balance',
    method: 'get',
});

//重置提现密码
export const resetMemberWithdrawPasswrod = makeRequest({
    url: PREFIX + 'merchant/member/reset/withdraw/password',
    method: 'post',
});

//会员转移
export const memberTransfer = makeRequest({
    url: PREFIX + 'merchant/member/transfer',
    method: 'post',
});

export const putupdateMerchant = makeRequest<any, Partial<Request_API.saveMerchantParams>>({
    url: PREFIX + 'company/merchant/updateMerchant',
    method: 'put',
});

//会员详情-》基本信息
export const queryBaseInfo = makeRequest({
    url: PREFIX + 'membershipDetails/basicInformation',
    method: 'post',
});

//会员详情-资金信息
export const queryFundingInfo = makeRequest({
    url: PREFIX + 'membershipDetails/fundingInformation',
    method: 'post',
});
//会员详情-推广数据
export const querPromotionInfo = makeRequest({
    url: PREFIX + 'membershipDetails/promotionalData',
    method: 'post',
});

//会员详情-银行卡列表
export const querBankCardList = makeRequest({
    url: PREFIX + 'membershipDetails/bankCardList',
    method: 'post',
});

//会员详情-虚拟币地址列表
export const queryVirtualCoinList = makeRequest({
    url: PREFIX + 'membershipDetails/virtualCoinList',
    method: 'post',
});

//会员详情-会员银行卡列表
export const queryMemberBankList = makeRequest({
    url: PREFIX + 'membershipDetails/bankCardInformation',
    method: 'post',
});

export const getWithdrawalsList = makeRequest<Request_API.pageType<Request_API.WithdrawalsListRes[]>>({
    url: PREFIX + 'master/withdrawals/list',
    method: 'get',
});
