import makeRequest from '../../request';

const PREFIX = '/kkr-merchant-orchestration-center/';

//会员账变列表(分页)
export const queryMemberAccountChangeReport = makeRequest({
    url: PREFIX + 'merchant/findMemberRechargeRecordsByCo',
    method: 'post',
});

//返回会员账变类型列表
export const queryMemberAccountChangeType = makeRequest({
    url: PREFIX + 'merchant/findAmountChangeTypeList',
    method: 'post',
});

//导出会员账变列表
export const memberRechargeRecordsExcel = makeRequest({
    url: PREFIX + 'merchant/memberRechargeRecordsExcel',
    method: 'post',
    isExport: true,
});
