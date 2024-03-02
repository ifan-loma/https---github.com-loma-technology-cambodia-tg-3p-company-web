import type { RouteType } from '~/types/router';

const Layout = () => import('@/layout/index.vue');

export default {
    name: 'vipManagement',
    path: '/vipManagement',
    component: Layout,
    redirect: '/vipManagement/vipDiscription',
    meta: {
        title: 'VIP管理',
        order: 2,
    },
    children: [
        {
            name: 'vipDiscription',
            path: 'vipDiscription',
            component: () => import('./vipDiscription/index.vue'),
            meta: {
                title: 'VIP说明',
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
