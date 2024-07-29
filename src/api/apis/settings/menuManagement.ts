/*
 * @Description:
 * @Author: Disha
 * @Date: 2024-06-10 09:57:51
 * @LastEditors: your name
 * @LastEditTime: 2024-07-29 11:02:17
 * @FilePath: \kk-merchant-web-vue\src\api\apis\settings\menuManagement.ts
 */
import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/';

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
