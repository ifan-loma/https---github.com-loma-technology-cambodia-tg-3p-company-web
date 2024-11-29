import makeRequest from '@/api/request';

const PREFIX = '/kkr-merchant-orchestration-center/';

//分页查询当前登录代理的推广链接 - Paginated query of the promotion link of the currently logged-in agent
export const queryPromotionLinkList = makeRequest<any, any>({
    url: PREFIX + 'promotion/link/list',
    method: 'get',
});

//添加推广链接 - Add promotional link
export const addPromotionLinkList = makeRequest<any, any>({
    url: PREFIX + 'promotion/link/create',
    method: 'post',
});

//删除推广链接 - Delete promotional link
export const deletePromotionalLink = (id: any) =>
    makeRequest({
        url: PREFIX + `promotion/link/delete/${id}`,
        method: 'delete',
    })();
