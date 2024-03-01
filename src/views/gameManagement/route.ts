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
        {
            name: 'game',
            path: 'game',
            component: () => import('./game/index.vue'),
            meta: {
                title: '游戏管理',
            },
        },
        {
            name: 'bettingSlip',
            path: 'bettingSlip',
            component: () => import('./bettingSlip/index.vue'),
            meta: {
                title: '游戏注单',
            },
        },
        {
            name: 'abnormalTicket',
            path: 'abnormalTicket',
            component: () => import('./abnormalTicket/index.vue'),
            meta: {
                title: '异常注单',
            },
        },
    ],
} as RouteType;
