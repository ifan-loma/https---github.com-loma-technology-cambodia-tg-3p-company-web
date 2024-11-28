import makeRequest from '../../request';

const PREFIX = '/kkr-merchant-orchestration-center/';

//修改活动状态 Modify activity status
export const postupdateActivityStatus = makeRequest({
    url: PREFIX + 'merchant/active/update/status',
    method: 'post',
});

//首存-单一APi-流水API-注册送-充值送统计 First deposit-single API-rolling API-registration bonus-recharge statistics
export const postregisterOrRechargeActiveStatistics = makeRequest({
    url: PREFIX + 'merchant/active/registerOrRecharge/statistic',
    method: 'post',
});

//Update and save activities 更新、保存活动
export const saveTemplate = makeRequest({
    url: PREFIX + 'merchant/active/saveOrUpdate',
    method: 'post',
});

//活动详情 Event Details
export const getactiveDetail = (id: string) => {
    return makeRequest<any>({
        url: PREFIX + `merchant/active/detail/${id}`,
        method: 'get',
    })();
};

//活动记录 Activity record
export const postactivityRecordsList = makeRequest({
    url: PREFIX + 'merchant/active/record',
    method: 'post',
});

//幸运转盘统计 Wheel of Fortune Statistics
export const postWheelofFortuneActiveStatistics = makeRequest({
    url: PREFIX + 'merchant/active/fortune/statistic',
    method: 'post',
});

//邀请活动记录 invite Activity record
export const queryInviteRecord = makeRequest({
    url: PREFIX + 'merchant/active/invite/record',
    method: 'post',
});

//特定商家的活動活躍列表 Activity Active List For Particular Merchant
export const postactivityActiveList = makeRequest({
    url: PREFIX + 'merchant/active/activityActiveLists',
    method: 'get',
});

//生成活动id(js+日期+四位数) Generate event id ( 'js' + date(yyyy-MM-dd) + four digits)
export const getActivityNumber = makeRequest({
    url: PREFIX + 'merchant/active/generator/activityNumbers',
    method: 'post',
});
