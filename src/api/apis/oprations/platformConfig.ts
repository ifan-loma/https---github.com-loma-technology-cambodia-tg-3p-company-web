import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/';

export const getapplicationSetting = makeRequest<Request_API.PlatformSettingRes[]>({
    url: PREFIX + 'application/setting',
    method: 'get',
});

export const postsaveapplicationSetting = (endpoint: string) => {
    return makeRequest<any, any>({
        url: PREFIX + 'application/setting/' + endpoint,
        method: 'post',
    });
};
