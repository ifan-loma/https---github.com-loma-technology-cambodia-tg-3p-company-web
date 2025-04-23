import makeRequest from '../../../request';

const PREFIX = '/merchant-backend-center/';

//分页查询会员反查列表(根据ip查) - member check by ip
export const memberCheckByIp = makeRequest({
    url: PREFIX + 'memberCheck/memberCheckByIp',
    method: 'post',
});
