import makeRequest from '@/api/request';

const PREFIX = '/merchant-backend-center/';

//查询用户洗码领取记录 Clear user code volume based on ID
export const queryMemberCodeWashRecordVo = makeRequest({
    url: PREFIX + 'merchant/member/getMemberCodeWashRecordVo',
    method: 'get',
});
