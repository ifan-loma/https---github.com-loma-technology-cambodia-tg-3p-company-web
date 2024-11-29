import makeRequest from '../../request';

const PREFIX = '/kkr-merchant-orchestration-center/';

//登入設備列表 Login Device Listing
export const getfindAllUserDevices = makeRequest({
    url: PREFIX + 'login/device/findAll',
    method: 'get',
});

//登入 設備聯絡人列表 Login Device contact Listing
export const getfindAllContact = makeRequest({
    url: PREFIX + 'login/device/findAllContact',
    method: 'get',
});
