import type { RouteType } from '~/types/router';

const Layout = () => import('@/layout/index.vue');

export default {
    name: 'oprations',
    path: '/oprations',
    component: Layout,
    redirect: '/oprations/platformConfig',
    meta: {
        title: '运营管理',
        order: 6,
    },
    children: [
        {
            name: 'oprationCenter',
            path: 'oprationCenter',
            meta: {
                title: '运营中心',
            },
            children: [
                {
                    name: 'platformConfig',
                    path: 'platformConfig',
                    component: () => import('./oprationCenter/platformConfig/index.vue'),
                    meta: {
                        title: '平台配置',
                    },
                },
                {
                    name: 'userDeviceLog',
                    path: 'userDeviceLog',
                    component: () => import('./oprationCenter/userDeviceLog/index.vue'),
                    meta: {
                        title: '用户设备记录',
                    },
                },
                {
                    name: 'AdvertisementMapConfig',
                    path: 'AdvertisementMapConfig',
                    component: () => import('./oprationCenter/AdvertisementMapConfig/index.vue'),
                    meta: {
                        title: '广告图配置',
                    },
                },
                {
                    name: 'AnnouncementMessageConfig',
                    path: 'AnnouncementMessageConfig',
                    component: () => import('./oprationCenter/AnnouncementMessageConfig/index.vue'),
                    meta: {
                        title: '公告消息配置',
                    },
                },
                {
                    name: 'HelpCenterConfig',
                    path: 'HelpCenterConfig',
                    component: () => import('./oprationCenter/HelpCenterConfig/index.vue'),
                    meta: {
                        title: '客服中心配置',
                    },
                },
                {
                    name: 'GameShuffleConfiguration',
                    path: 'GameShuffleConfiguration',
                    component: () => import('./oprationCenter/GameShuffleConfiguration/index.vue'),
                    meta: {
                        title: '游戏洗码配置',
                    },
                },
            ],
        },
        {
            name: 'activityManagement',
            path: 'activityManagement',
            meta: {
                title: '活动管理',
            },
            children: [
                {
                    name: 'ActivityList',
                    path: 'ActivityList',
                    component: () => import('./activityManagement/ActivityList/index.vue'),
                    meta: {
                        title: '活动列表',
                    },
                },
                {
                    name: 'FoundingActivities',
                    path: 'FoundingActivities',
                    component: () => import('./activityManagement/FoundingActivities/index.vue'),
                    meta: {
                        title: '创建活动',
                        activeMenu: 'ActivityList',
                    },
                    isHidden: true,
                },
                {
                    name: 'firstDepositDesignatedVenueEventTemplate',
                    path: 'firstDepositDesignatedVenueEventTemplate',
                    component: () => import('./activityManagement/firstDepositDesignatedVenueEventTemplate/index.vue'),
                    meta: {
                        title: '首存指定场馆活动模板',
                    },
                    isHidden: true,
                },
                {
                    name: 'singleApiContestEventTemplate',
                    path: 'singleApiContestEventTemplate',
                    component: () => import('./activityManagement/singleApiContestEventTemplate/index.vue'),
                    meta: {
                        title: '单一API比赛活动模板',
                    },
                    isHidden: true,
                },
                {
                    name: 'streamingSingleApiCampaignTemplates',
                    path: 'streamingSingleApiCampaignTemplates',
                    component: () => import('./activityManagement/streamingSingleApiCampaignTemplates/index.vue'),
                    meta: {
                        title: '流水单一API活动模板',
                    },
                    isHidden: true,
                },
                {
                    name: 'recordOfActivities',
                    path: 'recordOfActivities',
                    component: () => import('./activityManagement/recordOfActivities/index.vue'),
                    meta: {
                        title: '活动记录',
                    },
                },
                {
                    name: 'activityStatistics',
                    path: 'activityStatistics',
                    component: () => import('./activityManagement/activityStatistics/index.vue'),
                    meta: {
                        title: '活动统计',
                    },
                },
            ],
        },
    ],
} as RouteType;
