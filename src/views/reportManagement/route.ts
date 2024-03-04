import type { RouteType } from '~/types/router';

const Layout = () => import('@/layout/index.vue');

export default {
    name: 'reportManagement',
    path: '/reportManagement',
    component: Layout,
    meta: {
        title: '报表管理',
        order: 8,
    },
    children: [],
} as RouteType;
