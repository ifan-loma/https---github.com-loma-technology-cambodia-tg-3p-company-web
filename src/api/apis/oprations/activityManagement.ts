import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/';

//首存-单一APi-流水API-注册送-充值送统计 First deposit-single API-rolling API-registration bonus-recharge statistics
export const postupdateActivityStatus = makeRequest<Request_API.customerServiceRes[]>({
    url: PREFIX + 'merchant/active/update/status',
    method: 'post',
});

export const postregisterOrRechargeActiveStatistics = makeRequest<Request_API.merchantListRes, Request_API.WheelofFortuneStatsRes>({
    url: PREFIX + 'merchant/active/registerOrRecharge/statistic',
    method: 'post',
});

export const saveTemplate = makeRequest<any, any>({
    url: PREFIX + 'merchant/active/saveOrUpdate',
    method: 'post',
});

export const getactiveDetail = (id: string) => {
    return makeRequest<any>({
        url: PREFIX + `merchant/active/detail/${id}`,
        method: 'get',
    })();
};

export const postactivityRecordsList = makeRequest<Request_API.activityRecordsParams, Request_API.activityRecordsRes>({
    url: PREFIX + '/merchant/active/record',
    method: 'post',
});

export const postWheelofFortuneActiveStatistics = makeRequest<Request_API.merchantListRes, Request_API.activityStatsRes>({
    url: PREFIX + '/merchant/active/fortune/statistic',
    method: 'post',
});

export const postactivityActiveList = makeRequest<any>({
    url: PREFIX + 'merchant/active/activityActiveLists',
    method: 'get',
});

export const getActivityNumber = makeRequest<any>({
    url: PREFIX + 'merchant/active/generator/activityNumbers',
    method: 'post',
});
