import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/';

//分页查询会员反查列表
export const memberCheckSelectMemberCheckPage = makeRequest<any, Request_API.memberCheckParams>({
    url: PREFIX + 'memberCheck/selectMemberCheckPage',
    method: 'post',
});
