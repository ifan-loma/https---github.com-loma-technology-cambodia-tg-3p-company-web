import makeRequest from '@/api/request';

const PREFIX = '/merchant-backend-center/';

//會員每日營業額 member Daily Turnover
export const queryMemberDailyTurnovers = makeRequest({
    url: PREFIX + 'membershipDetails/memberDailyTurnovers',
    method: 'post',
});
