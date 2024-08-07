/*
 * @Author: your name
 * @Date: 2024-05-23 16:20:56
 * @LastEditors: your name
 * @LastEditTime: 2024-08-03 14:14:16
 * @Description:
 * @FilePath: \kk-company-web-vue\src\api\apis\activityConfig.ts
 */
import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/';

// 活动配置列表
export const getlistActivityConfig = makeRequest<Request_API.pageType<Request_API.ActivityRes[]>>({
    url: PREFIX + 'merchantActivity/listActivityConfigList',
    method: 'post',
});

// 新增与更新活动配置
export const postsaveOrUpdateActivity = makeRequest<null, Partial<Request_API.saveActivityParams>>({
    url: PREFIX + 'merchantActivity/saveOrUpdateActivity',
    method: 'post',
});

//更新活动状态
export const updateStatus = makeRequest<null, any>({
    url: PREFIX + 'activity/update/status',
    method: 'post',
});

// 活动管理列表
export const geteventAcitivity = makeRequest<Request_API.pageType<Request_API.ActivityRes[]>>({
    url: PREFIX + 'activity/listEventActivity',
    method: 'post',
});

// 删除活动管理
export const deleteEventActivity = (id: number) =>
    makeRequest({
        url: PREFIX + `activity/eventActivity/${id}`,
        method: 'delete',
    })();

// 新增活动管理
export const postsaveEventActivity = makeRequest<null, Request_API.saveEventActivityParams>({
    url: PREFIX + 'activity/addEventActivity',
    method: 'post',
});

// //查询所有的活动类型信息 - all activity list
// export const queryAllActivityList = makeRequest({
//     url: PREFIX + 'activity/all/listEventActivity',
//     method: 'get',
// });
