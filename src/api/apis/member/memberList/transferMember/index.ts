import makeRequest from '@/api/request';

const PREFIX = '/merchant-backend-center/';

//会员转移 Membership transfer
export const memberTransfer = makeRequest({
    url: PREFIX + 'merchant/member/transfer',
    method: 'post',
});
