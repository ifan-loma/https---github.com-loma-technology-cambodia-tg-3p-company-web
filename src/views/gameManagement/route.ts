import type { RouteType } from '~/types/router';

const Layout = () => import('@/layout/index.vue');

export default {
    name: 'gameManagement',
    path: '/gameManagement',
    component: Layout,
    redirect: '/gameManagement/gameVenuManagement',
    meta: {
        title: '游戏管理',
        order: 5,
    },
    children: [
        {
            name: 'gameVenuManagement',
            path: 'gameVenuManagement',
            component: () => import('./gameVenuManagement/index.vue'),
            meta: {
                title: '游戏场馆管理',
            },
        },
        {
            name: 'walletManagement',
            path: 'walletManagement',
            component: () => import('./walletManagement/index.vue'),
            meta: {
                title: '钱包管理',
            },
        },
    ],
} as RouteType;
