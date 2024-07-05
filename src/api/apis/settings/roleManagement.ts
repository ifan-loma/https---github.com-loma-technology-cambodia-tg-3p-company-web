import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/merchant/';

export const getRolesList = makeRequest<Request_API.pageType<Request_API.roleResult[]>>({
    url: PREFIX + 'roles',
    method: 'get',
});

export const deleteRoleById = (id: number) =>
    makeRequest({
        url: PREFIX + `roles/${id}`,
        method: 'delete',
    })();

export const postsaveRole = makeRequest<null, Partial<Request_API.saveRoleParams>>({
    url: PREFIX + 'roles/saveOrUpdate',
    method: 'post',
});

export const postupdateRole = makeRequest<null, Partial<Request_API.saveRoleParams>>({
    url: PREFIX + 'roles/saveOrUpdate',
    method: 'post',
});
