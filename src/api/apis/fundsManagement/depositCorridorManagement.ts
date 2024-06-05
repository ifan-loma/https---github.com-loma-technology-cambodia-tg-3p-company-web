/*
 * @Author: your name
 * @Date: 2024-05-28 10:18:58
 * @LastEditors: your name
 * @LastEditTime: 2024-06-05 10:51:44
 * @Description:
 * @FilePath: \kk-merchant-web-vue\src\api\apis\fundsManagement\depositCorridorManagement.ts
 */
import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/';

//支付通道-存款通道列表-分页
export const depositChannelList = makeRequest<Request_API.PaymentType, Request_API.PaymentTypeSearchParams>({
    url: PREFIX + 'merchant/online/channel/deposit/page',
    method: 'post',
});

//支付通道-商户所有存取款通道列表
export const merChantOnlineChannelValidChannel = makeRequest<any, any>({
    url: PREFIX + 'merchant/online/channel/validChannel',
    method: 'post',
});

//获取支付商业务类型下拉列表
export const payerTypeList = (bizType: number) =>
    makeRequest<any>({
        url: PREFIX + `payerManager/provider/businessType/selectList/${bizType}`,
        method: 'get',
    })();

//支付通道-存款通道-修改-保存
export const saveOrUpdateDepositChannel = makeRequest<null, Request_API.PaymentType>({
    url: PREFIX + 'merchant/online/channel/deposit/sava',
    method: 'post',
});

export const editDepositChannelStatus = makeRequest<null, any>({
    url: PREFIX + 'merchant/online/channel/saveOrUpdate',
    method: 'post',
});

export const getPaymentChannelSelectList = makeRequest<Request_API.PaymentType[]>({
    url: PREFIX + 'incoming/channel/channelList',
    method: 'post',
});

export const getDepositChannelSelectList = makeRequest<Request_API.PaymentType[]>({
    url: PREFIX + 'merchant/online/channel/validChannel',
    method: 'post',
});

export const getPayerSelectlList = makeRequest<Request_API.Payer[]>({
    url: PREFIX + 'payerManager/selectList',
    method: 'post',
});

export const getPaymentTypeSelectlList = makeRequest<Request_API.Payer[]>({
    url: PREFIX + 'paymentProvider/paymentProviderSelectList',
    method: 'post',
});

export const getCurrencySelectList = makeRequest<Request_API.allCurrenciesRes[]>({
    url: PREFIX + 'currency/getCurrencyBoxList',
    method: 'get',
});

export const getDepositTypeSelectlList = makeRequest<Request_API.PaymentType[]>({
    url: PREFIX + 'onlineDepositTypeManager/selectList',
    method: 'post',
});
