import type { RouteType } from '~/types/router';

const Layout = () => import('@/layout/index.vue');

export default {
    name: 'memberManagement',
    path: '/memberManagement',
    component: Layout,
    redirect: '/memberManagement/memberList',
    meta: {
        title: '会员中心',
        order: 2,
    },
    children: [
        {
            name: 'memberList',
            path: 'memberList',
            component: () => import('./memberList/index.vue'),
            meta: {
                title: '会员列表',
            },
        },
        {
            name: 'memberListDetails',
            path: 'memberListDetails/:id',
            component: () => import('./memberListDetails/index.vue'),
            meta: {
                title: '商户列表详情',
                activeMenu: 'memberList',
            },
            isHidden: true,
        },

        {
            name: 'MemberLoginLogs',
            path: 'loginLogs',
            component: () => import('./loginLog/index.vue'),
            meta: {
                title: '会员登录日志',
            },
        },
    ],
} as RouteType;
