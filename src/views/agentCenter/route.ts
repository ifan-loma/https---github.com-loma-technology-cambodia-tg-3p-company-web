import type { RouteType } from '~/types/router';

const Layout = () => import('@/layout/index.vue');

export default {
    name: 'agentCenter',
    path: '/agentCenter',
    component: Layout,
    redirect: '/agentCenter/ThreeTierAgency',
    meta: {
        title: '代理中心',
        order: 3,
    },
    children: [
        {
            name: 'ThreeTierAgency',
            path: 'ThreeTierAgency',
            redirect: '/agentCenter/ThreeTierAgency/agencyManagement',
            meta: {
                title: '三层代理',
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
                {
                    name: 'agentDetails',
                    path: 'agentDetails',
                    component: () => import('./ThreeTierAgency/agentDetails/index.vue'),
                    meta: {
                        title: '代理详情',
                        activeMenu: 'agencyManagement',
                    },
                    isHidden: true,
                },
                {
                    name: 'consolidatedReport',
                    path: 'consolidatedReport',
                    component: () => import('./ThreeTierAgency/consolidatedReport/index.vue'),
                    meta: {
                        title: '综合报表',
                    },
                },
                {
                    name: 'dailySettlementDetails',
                    path: 'dailySettlementDetails',
                    component: () => import('./ThreeTierAgency/dailySettlementDetails/index.vue'),
                    meta: {
                        title: '每日结算细节',
                        activeMenu: 'consolidatedReport',
                    },
                    isHidden: true,
                },
                {
                    name: 'operationRecord',
                    path: 'operationRecord',
                    component: () => import('./ThreeTierAgency/operationRecord/index.vue'),
                    meta: {
                        title: '操作记录',
                    },
                },
            ],
        },
        {
            name: 'unlimitedAgents',
            path: 'unlimitedAgents',
            meta: {
                title: '无限代理',
            },
            children: [
                {
                    name: 'agentList',
                    path: 'agentList',
                    component: () => import('./unlimitedAgents/agentList/index.vue'),
                    meta: {
                        title: '代理列表',
                    },
                },
                {
                    name: 'agentList',
                    path: 'agentList',
                    component: () => import('./unlimitedAgents/agentList/index.vue'),
                    meta: {
                        title: '平台',
                    },
                    isHidden: true,
                },
                {
                    name: 'agentList',
                    path: 'agentList',
                    component: () => import('./unlimitedAgents/agentList/index.vue'),
                    meta: {
                        title: '总代',
                    },
                    isHidden: true,
                },
                {
                    name: 'agentList',
                    path: 'agentList',
                    component: () => import('./unlimitedAgents/agentList/index.vue'),
                    meta: {
                        title: '一级',
                    },
                    isHidden: true,
                },
                {
                    name: 'agentList',
                    path: 'agentList',
                    component: () => import('./unlimitedAgents/agentList/index.vue'),
                    meta: {
                        title: '二级',
                    },
                    isHidden: true,
                },
                {
                    name: 'agentList',
                    path: 'agentList',
                    component: () => import('./unlimitedAgents/agentList/index.vue'),
                    meta: {
                        title: '三级',
                    },
                    isHidden: true,
                },
                {
                    name: 'agentList',
                    path: 'agentList',
                    component: () => import('./unlimitedAgents/agentList/index.vue'),
                    meta: {
                        title: '代理审核',
                    },
                },
                {
                    name: 'agentList',
                    path: 'agentList',
                    component: () => import('./unlimitedAgents/agentList/index.vue'),
                    meta: {
                        title: '额度管理',
                    },
                },
                {
                    name: 'agentList',
                    path: 'agentList',
                    component: () => import('./unlimitedAgents/agentList/index.vue'),
                    meta: {
                        title: '代理提现管理',
                    },
                    children: [
                        {
                            name: 'agentList',
                            path: 'agentList',
                            component: () => import('./unlimitedAgents/agentList/index.vue'),
                            meta: {
                                title: '银行卡提现',
                            },
                        },
                        {
                            name: 'agentList',
                            path: 'agentList',
                            component: () => import('./unlimitedAgents/agentList/index.vue'),
                            meta: {
                                title: '虚拟币提现',
                            },
                        },
                        {
                            name: 'agentList',
                            path: 'agentList',
                            component: () => import('./unlimitedAgents/agentList/index.vue'),
                            meta: {
                                title: 'HUIONE提现',
                            },
                        },
                        {
                            name: 'agentList',
                            path: 'agentList',
                            component: () => import('./unlimitedAgents/agentList/index.vue'),
                            meta: {
                                title: '押金本金提现',
                            },
                        },
                    ],
                },
                {
                    name: 'agentList',
                    path: 'agentList',
                    component: () => import('./unlimitedAgents/agentList/index.vue'),
                    meta: {
                        title: '押金充值审核',
                    },
                },
                {
                    name: 'agentList',
                    path: 'agentList',
                    component: () => import('./unlimitedAgents/agentList/index.vue'),
                    meta: {
                        title: '代理盈亏报表',
                    },
                },
                {
                    name: 'agentList',
                    path: 'agentList',
                    component: () => import('./unlimitedAgents/agentList/index.vue'),
                    meta: {
                        title: '代理账变报表',
                    },
                },
                {
                    name: 'agentList',
                    path: 'agentList',
                    component: () => import('./unlimitedAgents/agentList/index.vue'),
                    meta: {
                        title: '代理佣金报表',
                    },
                },
                {
                    name: 'agentList',
                    path: 'agentList',
                    component: () => import('./unlimitedAgents/agentList/index.vue'),
                    meta: {
                        title: '银行卡管理',
                    },
                },
                {
                    name: 'agentList',
                    path: 'agentList',
                    component: () => import('./unlimitedAgents/agentList/index.vue'),
                    meta: {
                        title: '线上提款账号管理',
                    },
                },
                {
                    name: 'agentList',
                    path: 'agentList',
                    component: () => import('./unlimitedAgents/agentList/index.vue'),
                    meta: {
                        title: '代理转账记录',
                    },
                },
                {
                    name: 'agentList',
                    path: 'agentList',
                    component: () => import('./unlimitedAgents/agentList/index.vue'),
                    meta: {
                        title: '会员溢出申请审核',
                    },
                },
            ],
        },
    ],
} as RouteType;
