import makeRequest from '@/api/request';

const PREFIX = '/kkr-merchant-orchestration-center/';

//分页查询收款银行卡管理 Paginated query payment bank card management
export const getBankCardManagement = makeRequest({
    url: PREFIX + 'bankCardManagement/getBankCardManagementByCriteria',
    method: 'post',
});

//删除收款银行卡管理数据 Delete beneficiary bank card management data
export const deleteBankCardManagement = (id: number) =>
    makeRequest({
        url: PREFIX + `bankCardManagement/deleteBankCardManagement/${id}`,
        method: 'post',
    })();

//修改收款银行卡管理数据 Modify beneficiary bank card management data
export const updateBankChannelManagement = ({ params }) =>
    makeRequest({
        url: PREFIX + 'bankCardManagement/updateBankCardManagement/' + params.id,
        method: 'post',
        params,
    })();

//查询银行通道设置有效下拉框数据 Query the effective drop-down box data of bank channel settings
export const getValidBankChannelSettings = makeRequest({
    url: PREFIX + 'bankChannelSettings/getValidBankChannelSettings',
    method: 'get',
});

//新增收款银行卡管理数据 Added payment bank card management data
export const createBankCardManagement = makeRequest({
    url: PREFIX + 'bankCardManagement/createBankCardManagement',
    method: 'post',
});
