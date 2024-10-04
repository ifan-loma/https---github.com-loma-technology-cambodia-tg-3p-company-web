import makeRequest from '@/api/request';

const PREFIX = '/merchant-backend-center/';

//获取用户所有游戏钱包 -- Get all game wallets of the user
export const queryUserWalletList = makeRequest({
    url: PREFIX + 'merchant/userWalletList',
    method: 'post',
});
