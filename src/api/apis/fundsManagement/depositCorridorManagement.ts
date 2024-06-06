/*
 * @Author: your name
 * @Date: 2024-05-28 10:18:58
 * @LastEditors: your name
 * @LastEditTime: 2024-06-06 10:44:55
 * @Description:
 * @FilePath: \kk-merchant-web-vue\src\api\apis\fundsManagement\depositCorridorManagement.ts
 */
import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/';

//支付通道-存款通道列表-分页
export const depositChannelList = makeRequest<Request_API.PaymentType, Request_API.PayerSearchParams>({
    url: PREFIX + 'merchant/online/channel/deposit/page',
    method: 'post',
});

//支付通道-商户所有存取款通道列表
export const getDepositChannelSelectList = makeRequest<Request_API.PaymentType[]>({
    url: PREFIX + 'merchant/online/channel/validChannel',
    method: 'post',
});

//获取商户币种下拉列表
export const getCurrencySelectList = makeRequest<Request_API.allCurrenciesRes[]>({
    url: PREFIX + 'currency/getCurrencyBoxList',
    method: 'get',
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

//支付通道-启用-禁用
export const editDepositChannelStatus = makeRequest<null, any>({
    url: PREFIX + 'merchant/online/channel/saveOrUpdate',
    method: 'post',
});

//查询页-渠道下拉列表 find list of Incoming channel name -》laoxia
export const getPaymentChannelSelectList = makeRequest<Request_API.PaymentType[]>({
    url: PREFIX + 'incoming/channel/channelList',
    method: 'post',
});

//支付商列表
export const getPayerSelectlList = makeRequest<Request_API.Payer[]>({
    url: PREFIX + 'payerManager/selectList',
    method: 'post',
});

//支付类型下拉列表 paymentProvider list
export const getPaymentTypeSelectlList = makeRequest<Request_API.Payer[]>({
    url: PREFIX + 'paymentProvider/paymentProviderSelectList',
    method: 'post',
});

//在线存款类型选择列表
export const getDepositTypeSelectlList = makeRequest<Request_API.PaymentType[]>({
    url: PREFIX + 'onlineDepositTypeManager/selectList',
    method: 'post',
});
