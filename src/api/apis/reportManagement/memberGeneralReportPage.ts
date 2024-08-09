import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/';

export const postMemberGeneralReportPage = makeRequest({
    url: PREFIX + 'report/getMemberGeneralReportPage',
    method: 'post',
});
