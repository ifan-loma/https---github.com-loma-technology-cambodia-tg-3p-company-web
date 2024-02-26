import type { RouteType } from '~/types/router';

const Layout = () => import('@/layout/index.vue');

export default {
    name: 'reportManagement',
    path: '/reportManagement',
    component: Layout,
    redirect: '/reportManagement/operatingStatements',
    meta: {
        title: '报表管理',
        order: 4,
    },
    children: [
        {
            name: 'operatingStatements',
            path: 'operatingStatements',
            component: () => import('@/views/reportManagement/operatingStatements/index.vue'),
            meta: {
                title: '经营报表',
            },
            keepAlive: true,
        },
        {
            name: 'venuProfitLoss',
            path: 'venuProfitLoss',
            component: () => import('@/views/reportManagement/venuProfitLoss/index.vue'),
            meta: {
                title: '场馆盈亏',
                keepAlive: true,
            },
        },
        {
            name: 'thirdpartyinquiry',
            path: 'thirdpartyinquiry',
            component: () => import('@/views/reportManagement/thirdpartyinquiry/index.vue'),
            meta: {
                title: '第三方账号查询',
                keepAlive: true,
            },
        },
        {
            name: 'onlineRechargeReport',
            path: 'onlineRechargeReport',
            component: () => import('@/views/reportManagement/rechargeReport/index.vue'),
            meta: {
                title: '在线充值报表',
                keepAlive: true,
            },
        },
        {
            name: 'bettingrecord',
            path: 'bettingrecord',
            component: () => import('@/views/reportManagement/bettingrecord/index.vue'),
            meta: {
                title: '投注记录',
                keepAlive: true,
            },
        },
    ],
} as RouteType;
