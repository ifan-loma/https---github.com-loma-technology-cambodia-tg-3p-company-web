import type { RouteType } from '~/types/router';

const Layout = () => import('@/layout/index.vue');

export default {
    name: 'fundsManagement',
    path: '/fundsManagement',
    component: Layout,

    meta: {
        title: '资金管理',
        order: 4,
    },
    children: [],
} as RouteType;
