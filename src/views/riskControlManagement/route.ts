import type { RouteType } from '~/types/router';

const Layout = () => import('@/layout/index.vue');

export default {
    name: 'riskControlManagement',
    path: '/riskControlManagement',
    component: Layout,

    meta: {
        title: '风控管理',
        order: 7,
    },
    children: [],
} as RouteType;
