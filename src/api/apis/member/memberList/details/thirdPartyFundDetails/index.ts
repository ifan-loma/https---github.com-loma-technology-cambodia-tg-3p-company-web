import makeRequest from '@/api/request';

const PREFIX = '/kkr-merchant-orchestration-center/';

//第三方基金詳情 third-party Fund Details
export const queryThirdFundDetails = makeRequest({
    url: PREFIX + 'report/betRecordPage',
    method: 'post',
});
