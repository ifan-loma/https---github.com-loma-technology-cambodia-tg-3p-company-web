import makeRequest from '@/api/request';

const PREFIX = '/kkr-merchant-orchestration-center/';

//新增会员人工加额 Manual top-up for new members
export const createManualMembershipIncrease = makeRequest({
    url: PREFIX + 'manualMembershipIncrease/createManualMembershipIncrease',
    method: 'post',
});
