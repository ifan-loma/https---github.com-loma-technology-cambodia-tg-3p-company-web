import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/merchant/';

export const postupdateActivityStatus = makeRequest<Request_API.customerServiceRes[]>({
    url: PREFIX + 'active/update/status',
    method: 'post',
});

export const postregisterOrRechargeActiveStatistics = makeRequest<Request_API.merchantListRes, Request_API.WheelofFortuneStatsRes>({
    url: PREFIX + 'active/registerOrRecharge/statistic',
    method: 'post',
});

export const saveTemplate = makeRequest<any, any>({
    url: PREFIX + 'active/saveOrUpdate',
    method: 'post',
});

export const getactiveDetail = (id: string) => {
    return makeRequest<any>({
        url: PREFIX + `active/detail/${id}`,
        method: 'get',
    })();
};

export const postactivityRecordsList = makeRequest<Request_API.activityRecordsParams, Request_API.activityRecordsRes>({
    url: PREFIX + 'active/record',
    method: 'post',
});

export const postWheelofFortuneActiveStatistics = makeRequest<Request_API.merchantListRes, Request_API.activityStatsRes>({
    url: PREFIX + 'active/fortune/statistic',
    method: 'post',
});

export const postactivityActiveList = makeRequest<any>({
    url: PREFIX + 'active/activityActiveLists',
    method: 'post',
});
