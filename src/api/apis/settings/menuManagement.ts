import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/merchant/';

export const getMenus = makeRequest<Request_API.pageType<Request_API.menuResult[]>, Partial<Request_API.menuParams>>({
    url: PREFIX + 'menus/findAll',
    method: 'get',
});

export const deleteMenu = (id: number) =>
    makeRequest({
        url: PREFIX + `menus/${id}`,
        method: 'delete',
    })();

export const postmenuSaveOrUpdate = makeRequest<null, Request_API.menuSaveOrUpdateParams>({
    url: PREFIX + 'menus/saveOrUpdate',
    method: 'post',
});
