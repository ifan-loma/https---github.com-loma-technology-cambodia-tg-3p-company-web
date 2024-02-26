import type { RouteType } from '~/types/router';

const Layout = () => import('@/layout/index.vue');

export default {
    name: 'memberManagement',
    path: '/memberManagement',
    component: Layout,
    redirect: '/memberManagement/memberList',
    meta: {
        title: '会员中心',
        order: 2,
    },
    children: [
        {
            name: 'memberList',
            path: 'memberList',
            component: () => import('./memberList/index.vue'),
            meta: {
                title: '会员列表',
            },
        },
        {
            name: 'memberListDetails',
            path: 'memberListDetails/:id',
            component: () => import('./memberListDetails/index.vue'),
            meta: {
                title: '商户列表详情',
                activeMenu: 'memberList',
            },
            isHidden: true,
        },
        {
            name: 'gameConfig',
            path: 'gameConfig',
            component: () => import('./gameConfig/index.vue'),
            meta: {
                title: '游戏场馆配置',
            },
        },
        {
            name: 'gameManagement',
            path: 'gameManagement/:gameVenueId',
            component: () => import('./gameManagement/index.vue'),
            meta: {
                title: '游戏管理',
                activeMenu: 'gameConfig',
            },
            isHidden: true,
        },
        {
            name: 'gameVenueManagement',
            path: 'gameVenueManagement',
            component: () => import('./gameVenueManagement/index.vue'),
            meta: {
                title: '游戏场馆管理',
                activeMenu: 'gameConfig',
            },
            isHidden: true,
        },
        // {
        //     name: 'gameVenueManagementDetails',
        //     path: 'gameVenueManagementDetails',
        //     component: () => import('./gameVenueManagementDetails/index.vue'),
        //     meta: {
        //         title: '游戏场馆配置详情',
        //         activeMenu: 'gameVenueManagement',
        //     },
        //     isHidden: true,
        // },
        {
            name: 'gameWalletManagement',
            path: 'gameWalletManagement',
            component: () => import('./gameWalletManagement/index.vue'),
            meta: {
                title: '游戏钱包配置',
                activeMenu: 'gameConfig',
            },
            isHidden: true,
        },
        {
            name: 'merchantPayManagement',
            path: 'merchantPayManagement',
            component: () => import('./merchantPayManagement/index.vue'),
            meta: {
                title: '商户出入款通道管理',
            },
        },
        {
            name: 'payerManagement',
            path: 'payerManagement',
            component: () => import('./payerManagement/index.vue'),
            meta: {
                title: '支付商管理',
                activeMenu: 'merchantPayManagement',
            },
            isHidden: true,
        },
        {
            name: 'smsConfig',
            path: 'smsConfig',
            component: () => import('./smsConfig/index.vue'),
            meta: {
                title: '短信配置',
            },
        },
        {
            name: 'smsChannelManagement',
            path: 'smsChannelManagement',
            component: () => import('./smsChannelManagement/index.vue'),
            meta: {
                title: '短信渠道管理',
                activeMenu: 'smsConfig',
            },
            isHidden: true,
        },
        {
            name: 'merchantLanguageConfig',
            path: 'merchantLanguageConfig',
            component: () => import('./merchantLanguageConfig/index.vue'),
            meta: {
                title: '商户语言配置',
            },
        },
        {
            name: 'merchantLanguageManagement',
            path: 'merchantLanguageManagement',
            component: () => import('./merchantLanguageManagement/index.vue'),
            meta: {
                title: '商户语言管理',
                activeMenu: 'merchantLanguageConfig',
            },
            isHidden: true,
        },
        {
            name: 'currencyConfig',
            path: 'currencyConfig',
            component: () => import('./currencyConfig/index.vue'),
            meta: {
                title: '币种配置',
            },
        },
        {
            name: 'currencyManagement',
            path: 'currencyManagement',
            component: () => import('./currencyManagement/index.vue'),
            meta: {
                title: '币种管理',
                activeMenu: 'currencyConfig',
            },
            isHidden: true,
        },
        {
            name: 'activityConfig',
            path: 'activityConfig',
            component: () => import('./activityConfig/index.vue'),
            meta: {
                title: '活动配置',
            },
        },
        {
            name: 'activityManagement',
            path: 'activityManagement',
            component: () => import('./activityManagement/index.vue'),
            meta: {
                title: '活动管理',
                activeMenu: 'activityConfig',
            },
            isHidden: true,
        },
        {
            name: 'operationRecord',
            path: 'operationRecord',
            component: () => import('./operationRecord/index.vue'),
            meta: {
                title: '操作记录',
            },
        },
    ],
} as RouteType;
