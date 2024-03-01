import type { RouteType } from '~/types/router';

const Layout = () => import('@/layout/index.vue');

export default {
    name: 'agentCenter',
    path: '/agentCenter',
    component: Layout,
    redirect: '/agentCenter/ThreeTierAgency/agencyManagement',
    meta: {
        title: '代理中心',
        order: 3,
    },
    children: [
        {
            name: 'ThreeTierAgency',
            path: 'ThreeTierAgency',
            meta: {
                title: '三级代理',
            },
            children: [
                {
                    name: 'agencyManagement',
                    path: 'agencyManagement',
                    component: () => import('./ThreeTierAgency/agencyManagement/index.vue'),
                    meta: {
                        title: '代理管理',
                    },
                },
            ],
        },
        {
            name: 'UnlimitedAgents',
            path: 'UnlimitedAgents',
            meta: {
                title: '无限代理',
            },
        },
    ],
} as RouteType;
