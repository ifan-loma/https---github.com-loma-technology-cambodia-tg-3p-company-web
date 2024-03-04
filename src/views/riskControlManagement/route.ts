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
    children: [
        {
            name: 'MemberRegistrationIpBlacklist',
            path: 'MemberRegistrationIpBlacklist',
            component: () => import('./MemberRegistrationIpBlacklist/index.vue'),
            meta: {
                title: '会员注册ip黑名单',
            },
        },
        {
            name: 'MemberLoginIpBlacklist',
            path: 'MemberLoginIpBlacklist',
            component: () => import('./MemberLoginIpBlacklist/index.vue'),
            meta: {
                title: '会员登录ip黑名单',
            },
        },
    ],
} as RouteType;
