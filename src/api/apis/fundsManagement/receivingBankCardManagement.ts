import makeRequest from '../../request';
 * @Author: your name
 * @Date: 2024-05-28 10:18:58
 * @LastEditors: your name
 * @LastEditTime: 2024-06-01 14:14:26
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\api\apis\fundsManagement\receivingBankCardManagement.ts
 */

const PREFIX = '/merchant-backend-center/';

export const getBankCardManagement = makeRequest<Request_API.pageType<Request_API.Bank>>({
    url: PREFIX + 'bankCardManagement/getBankCardManagementByCriteria',
    method: 'get',
});

export const deleteBankCardManagement = (id: number) =>
    makeRequest<{}>({
        url: PREFIX + `bankCardManagement/deleteBankCardManagement/${id}`,
        method: 'post',
    })();

export const updateBankChannelManagement = ({ params }) =>
    makeRequest<Request_API.Bank>({
        url: PREFIX + 'bankCardManagement/updateBankCardManagement/' + params.id,
        method: 'post',
        params,
    })();

export const getValidBankChannelSettings = makeRequest<Request_API.Bank[]>({
    url: PREFIX + 'bankChannelSettings/getValidBankChannelSettings',
    method: 'get',
});

export const createBankCardManagement = makeRequest<null, Request_API.Bank>({
    url: PREFIX + 'bankCardManagement/createBankCardManagement',
    method: 'post',
});
