import makeRequest from '@/api/request';

const PREFIX = '/kkr-merchant-orchestration-center/';

//获取用户所有游戏钱包 -- Get all game wallets of the user
export const queryUserWalletList = makeRequest({
    url: PREFIX + 'merchant/userWalletList',
    method: 'post',
});

//后台回收单个钱包余额接口 -- Backend recovery of a single wallet balance interface
export const oneKeyRecoverApi = makeRequest({
    url: PREFIX + 'merchant/oneKeyRecoverApi',
    method: 'post',
});

//后台刷新单个钱包余额接口 Background refresh single wallet balance interface
export const getBalanceApi = makeRequest({
    url: PREFIX + 'merchant/getBalanceApi',
    method: 'post',
});

//查询三方平台用户总余额- Query the total balance of users on third-party platforms
export const queryThirdTotalUserBalanceInfo = makeRequest({
    url: PREFIX + 'thirdTotalBalance/queryThirdTotalUserBalanceInfo',
    method: 'post',
});
