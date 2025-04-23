import makeRequest from '@/api/request';

const PREFIX = '/merchant-backend-center/';

//會員登入日誌 member login log
export const queryLoginLog = makeRequest({
    url: PREFIX + 'membershipDetails/loginLog',
    method: 'post',
});
