import makeRequest from '../../request';

const PREFIX = '/kkr-merchant-orchestration-center/';

export const getMenus = makeRequest<Request_API.pageType<Request_API.menuResult[]>, Partial<Request_API.menuParams>>({
    url: PREFIX + 'menus/findAllMenu',
    method: 'post',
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
