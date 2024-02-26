import type { RouteType } from '~/types/router';

const Layout = () => import('@/layout/index.vue');

export default {
    name: 'home',
    path: '/',
    component: Layout,
    redirect: '/home',
    meta: {
        order: 0,
    },
    children: [
        {
            name: 'home',
            path: 'home',
            component: () => import('./index.vue'),
            meta: {
                title: '首页',
            },
        },
    ],
} as RouteType;
