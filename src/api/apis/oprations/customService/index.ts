import makeRequest from '@/api/request';

const PREFIX = '/kkr-merchant-orchestration-center/';

//尋找所有客戶服務 Find all Customer Service
export const getfindCustomerService = makeRequest({
    url: PREFIX + 'customer/service/findAll',
    method: 'get',
});

//狀態更新 Status Update
export const postupdateStatusCustomerservice = makeRequest({
    url: PREFIX + 'customer/service/action',
    method: 'post',
});

//客戶服務保存-更新 Customer Service Save-Update
export const postSaveUpdateCustomerService = makeRequest<null, any>({
    url: PREFIX + 'customer/service/saveOrUpdate',
    method: 'post',
});

//删除客服 delete Customer Service
export const postDeleteCustomerservice = (id: number) =>
    makeRequest({
        url: PREFIX + `customer/service/delete/${id}`,
        method: 'delete',
    })();
