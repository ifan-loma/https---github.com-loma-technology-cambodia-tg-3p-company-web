import makeRequest from '../../request';

const PREFIX = '/kkr-merchant-orchestration-center/';

//支付通道-取款通道列表-分页
export const payoutChannelList = makeRequest<Request_API.withdrawChannelParams, any>({
    url: PREFIX + 'merchant/online/channel/withdraw/page',
    method: 'post',
});

//支付通道-出款通道-保存-修改
export const channelWithdrawSave = makeRequest<null, any>({
    url: PREFIX + 'merchant/online/channel/withdraw/save',
    method: 'post',
});

export const addPayoutChannel = makeRequest<null, Request_API.PaymentType>({
    url: PREFIX + 'payout/channel/add',
    method: 'post',
});
