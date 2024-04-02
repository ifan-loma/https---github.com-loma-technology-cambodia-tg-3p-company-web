import type { RouteType } from '~/types/router';

const Layout = () => import('@/layout/index.vue');

export default {
    name: 'memberManagement',
    path: '/memberManagement',
    component: Layout,
    redirect: '/memberManagement/memberList',
    meta: {
        title: '会员中心',
        order: 1,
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
                title: '会员详情',
                activeMenu: 'memberList',
            },
            isHidden: true,
        },
        // {
        //     name: 'memberLoginLogs',
        //     path: 'memberLoginLogs',
        //     component: () => import('./memberLoginLogs/index.vue'),
        //     meta: {
        //         title: '会员登录日志',
        //     },
        // },
        // {
        //     name: 'bankCardManagement',
        //     path: 'bankCardManagement',
        //     component: () => import('./bankCardManagement/index.vue'),
        //     meta: {
        //         title: '银行卡管理',
        //     },
        // },
        {
            name: 'thirdPartyAccount',
            path: 'thirdPartyAccount',
            component: () => import('./thirdPartyAccount/index.vue'),
            meta: {
                title: '第三方账号查询',
            },
        },
        {
            name: 'agentList',
            path: 'agentList',
            component: () => import('./agentList/index.vue'),
            meta: {
                title: '人人代查询',
            },
        },
        {
            name: 'memberCheck',
            path: 'memberCheck',
            component: () => import('./memberCheck/index.vue'),
            meta: {
                title: '会员反查',
            },
        },
        // {
        //     name: 'fundsChange',
        //     path: 'fundsChange',
        //     component: () => import('./fundsChange/index.vue'),
        //     meta: {
        //         title: '会员资金账变',
        //     },
        // },
        {
            name: 'exceptionOrders',
            path: 'exceptionOrders',
            component: () => import('./exceptionOrders/index.vue'),
            meta: {
                title: '异常订单',
            },
        },
        {
            name: 'vipConfig',
            path: 'vipConfig',
            component: () => import('./vipConfig/index.vue'),
            meta: {
                title: 'VIP配置',
            },
        },
    ],
} as RouteType;
