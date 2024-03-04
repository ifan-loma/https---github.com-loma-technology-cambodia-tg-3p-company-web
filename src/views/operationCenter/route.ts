import type { RouteType } from '~/types/router';

const Layout = () => import('@/layout/index.vue');

export default {
    name: 'operationCenter',
    path: '/operationCenter',
    component: Layout,
    redirect: '/operationCenter/platformConfig',
    meta: {
        title: '运营中心',
        order: 6,
    },
    children: [
        {
            name: 'platformConfig',
            path: 'platformConfig',
            component: () => import('@/views/operationCenter/platformConfig/index.vue'),
            meta: {
                title: '平台配置',
            },
        },
        {
            name: 'userDeviceLog',
            path: 'userDeviceLog',
            component: () => import('@/views/operationCenter/userDeviceLog/index.vue'),
            meta: {
                title: '用户设备记录',
            },
        },
        {
            name: 'helpCenter',
            path: 'helpCenter',
            component: () => import('@/views/operationCenter/helpCenter/index.vue'),
            meta: {
                title: '客服中心配置',
            },
        },
        {
            name: 'gamePlayConfig',
            path: 'gamePlayConfig',
            component: () => import('@/views/operationCenter/gamePlayConfig/index.vue'),
            meta: {
                title: '游戏戏码配置',
            },
        },
    ],
} as RouteType;
