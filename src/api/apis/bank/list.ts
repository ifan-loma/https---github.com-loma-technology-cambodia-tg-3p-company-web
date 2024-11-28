import makeRequest from '@/api/request';

const PREFIX = '/kkr-merchant-orchestration-center/';

//分页查询银行通道设置 Query bank channel settings by page
export const getBankChannelSettings = makeRequest({
    url: PREFIX + 'bankChannelSettings/getBankChannelSettingsByCriteria',
    method: 'post',
});

//删除银行通道设置数据 Delete bank channel setting data
export const deleteBankChannelSettings = (id: number) =>
    makeRequest<{}>({
        url: PREFIX + `bankChannelSettings/deleteBankChannelSettings/${id}`,
        method: 'delete',
    })();

//修改银行通道设置数据 Modify bank channel setting data
export const updateBankChannelSetting = ({ params }) =>
    makeRequest({
        url: PREFIX + 'bankChannelSettings/updateBankChannelSettings/' + params.id,
        method: 'put',
        params,
    })();

//新增银行通道设置数据 Added bank channel setting data
export const createBankChannelSetting = makeRequest({
    url: PREFIX + 'bankChannelSettings/createBankChannelSettings',
    method: 'post',
});
