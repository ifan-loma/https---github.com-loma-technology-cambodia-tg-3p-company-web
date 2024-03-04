import { RouteType } from '~/types/router';

const Layout = () => import('@/layout/index.vue');

export default {
    name: 'reportManagement',
    path: '/reportManagement',
    component: Layout,
    redirect: '/fundsManagement/ConfigurationOfOfflinePaymentInAndOut',
    meta: {
        title: '报表管理',
        order: 8,
    },
    children: [
        {
            name: 'ProfitAndLossAccount',
            path: 'ProfitAndLossAccount',
            meta: {
                titile: '盈亏报表',
            },
            children: [
                {
                    name: 'ProfitAndLossOfVenues',
                    path: 'ProfitAndLossOfVenues',
                    component: () => import('./ProfitAndLossAccount/ProfitAndLossOfVenues/index.vue'),
                    meta: {
                        title: '场馆盈亏',
                    },
                },
                {
                    name: 'MembershipProfitAndLoss',
                    path: 'MembershipProfitAndLoss',
                    component: () => import('./ProfitAndLossAccount/MembershipProfitAndLoss/index.vue'),
                    meta: {
                        title: '会员盈亏',
                    },
                },
                {
                    name: 'DailyProfitAndLoss',
                    path: 'DailyProfitAndLoss',
                    component: () => import('./ProfitAndLossAccount/DailyProfitAndLoss/index.vue'),
                    meta: {
                        title: '每日盈亏',
                    },
                },
            ],
        },
        {
            name: 'BasicStatements',
            path: 'BasicStatements',
            meta: {
                titile: '基础报表',
            },
            children: [
                {
                    name: 'MasterMembershipStatement',
                    path: 'MasterMembershipStatement',
                    component: () => import('./BasicStatements/MasterMembershipStatement/index.vue'),
                    meta: {
                        title: '会员总报表',
                    },
                },
                {
                    name: 'ActivityStatement',
                    path: 'ActivityStatement',
                    component: () => import('./BasicStatements/ActivityStatement/index.vue'),
                    meta: {
                        title: '活动报表',
                    },
                },
                {
                    name: 'AccessStatement',
                    path: 'AccessStatement',
                    component: () => import('./BasicStatements/AccessStatement/index.vue'),
                    meta: {
                        title: '存取报表',
                    },
                },
            ],
        },
        {
            name: 'StatementOfFunds',
            path: 'StatementOfFunds',
            meta: {
                titile: '资金报表',
            },
            children: [
                {
                    name: 'AgencyReconcilicationStatements',
                    path: 'AgencyReconcilicationStatements',
                    component: () => import('./StatementOfFunds/AgencyReconcilicationStatements/index.vue'),
                    meta: {
                        title: '代理对账报表',
                    },
                },
            ],
        },
    ],
} as RouteType;
