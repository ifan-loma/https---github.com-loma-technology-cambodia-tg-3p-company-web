import makeRequest from '@/api/request';

const PREFIX = '/kkr-merchant-orchestration-center/';

//VIP等級紀錄 Vip level record
export const queryVipLevelRecord = makeRequest({
    url: PREFIX + 'membershipDetails/vipLevelRecord',
    method: 'post',
});
