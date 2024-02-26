import type { RouteType } from '~/types/router';

const Layout = () => import('@/layout/index.vue');

export default {
    name: 'settings',
    path: '/settings',
    component: Layout,
    redirect: '/settings/menuManagement',
    meta: {
        title: '系统管理',
        order: 1,
    },
    children: [
        {
            name: 'menuManagement',
            path: 'menuManagement',
            component: () => import('@/views/settings/menuManagement/index.vue'),
            meta: {
                title: '菜单管理',
            },
        },
        {
            name: 'roleManagement',
            path: 'roleManagement',
            component: () => import('@/views/settings/roleManagement/index.vue'),
            meta: {
                title: '角色管理',
            },
        },
        {
            name: 'accountManagement',
            path: 'accountManagement',
            component: () => import('@/views/settings/accountManagement/index.vue'),
            meta: {
                title: '账户管理',
            },
        },
        {
            name: 'initalSuperAdminManagement',
            path: 'initalSuperAdminManagement',
            component: () => import('@/views/settings/initalSuperAdminManagement/index.vue'),
            meta: {
                title: '商户初始管理员',
            },
        },
        {
            name: 'ipWhitelisting',
            path: 'ipWhitelisting',
            component: () => import('@/views/settings/ipWhitelisting/index.vue'),
            meta: {
                title: '后台登录ip白名单',
            },
        },
        {
            name: 'operationLog',
            path: 'operationLog',
            component: () => import('@/views/settings/operationLog/index.vue'),
            meta: {
                title: '操作日志',
            },
        },
        {
            name: 'loginLog',
            path: 'loginLog',
            component: () => import('@/views/settings/loginLog/index.vue'),
            meta: {
                title: '登录日志',
            },
        },
        {
            name: 'multiLanguageSetting',
            path: 'multiLanguageSetting',
            redirect: '/settings/multiLanguageSetting/companyLanguage',
            meta: {
                title: '多语言设置',
            },
            children: [
                {
                    name: 'companyLanguage',
                    path: 'companyLanguage',
                    component: () => import('./multiLanguageSetting/companyLanguage/index.vue'),
                    meta: {
                        title: '总控后台翻译',
                    },
                },
                {
                    name: 'merchantLanguage',
                    path: 'merchantLanguage',
                    component: () => import('./multiLanguageSetting/merchantLanguage/index.vue'),
                    meta: {
                        title: '商户后台翻译',
                    },
                },
                {
                    name: 'agentLanguage',
                    path: 'agentLanguage',
                    component: () => import('./multiLanguageSetting/agentLanguage/index.vue'),
                    meta: {
                        title: '代理后台翻译',
                    },
                },
                {
                    name: 'clientLanguage',
                    path: 'clientLanguage',
                    component: () => import('./multiLanguageSetting/clientLanguage/index.vue'),
                    meta: {
                        title: '客户端翻译',
                    },
                },
            ],
        },
    ],
} as RouteType;
