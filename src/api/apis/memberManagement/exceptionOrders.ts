import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/merchant/';

//异常游戏投注列表分页查询
export const gameBetAbnormalRecordQueryListPage = makeRequest({
    url: PREFIX + 'gameBetAbnormalRecord/queryListPage',
    method: 'post',
});

//异常订单审核操作
export const gameBetAbnormalRecordAuditOrderById = makeRequest({
    url: PREFIX + 'gameBetAbnormalRecord/auditOrderById',
    method: 'post',
});
