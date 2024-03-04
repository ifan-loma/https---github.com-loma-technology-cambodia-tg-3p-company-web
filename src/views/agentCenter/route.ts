import { RouteType } from '~/types/router';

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
            name: 'UnlimitedAgents',
            path: 'UnlimitedAgents',
            meta: {
                title: '无限代理',
            },
            redirect: '/agentCenter/UnlimitedAgents/agentlist',
            children: [
                {
                    name: 'agentlist',
                    path: 'agentlist',
                    component: () => import('./UnlimitedAgents/agentlist/index.vue'),
                    meta: {
                        title: '代理列表',
                    },
                },
                {
                    name: 'agentAudit',
                    path: 'agentAudit',
                    component: () => import('./UnlimitedAgents/agentAudit/index.vue'),
                    meta: {
                        title: '代理审核',
                    },
                },
                {
                    name: 'quotaManagement',
                    path: 'quotaManagement',
                    component: () => import('./UnlimitedAgents/quotaManagement/index.vue'),
                    meta: {
                        title: '额度管理',
                    },
                },
                {
                    name: 'withdrawalsManagement',
                    path: 'withdrawalsManagement',
                    meta: {
                        title: '代理提现管理',
                    },
                    redirect: '/agentCenter/UnlimitedAgents/WithdrawalsFromBankCards',
                    children: [
                        {
                            name: 'WithdrawalsFromBankCards',
                            path: 'WithdrawalsFromBankCards',
                            component: () => import('./UnlimitedAgents/withdrawalsManagement/WithdrawalsFromBankCards/index.vue'),

                            meta: {
                                title: '银行卡提现',
                            },
                        },
                        {
                            name: 'VirtualCoinWithdrawal',
                            path: 'VirtualCoinWithdrawal',
                            component: () => import('./UnlimitedAgents/withdrawalsManagement/VirtualCoinWithdrawal/index.vue'),

                            meta: {
                                title: '虚拟币提现',
                            },
                        },
                        {
                            name: 'HuiOne',
                            path: 'HuiOne',
                            component: () => import('./UnlimitedAgents/withdrawalsManagement/HuiOne/index.vue'),

                            meta: {
                                title: 'HUIONE',
                            },
                        },
                        {
                            name: 'WithdrawalOfDepositPrincipal',
                            path: 'WithdrawalOfDepositPrincipal',
                            component: () => import('./UnlimitedAgents/withdrawalsManagement/WithdrawalOfDepositPrincipal/index.vue'),
                            meta: {
                                title: '押金本金提现',
                            },
                        },
                    ],
                },
                {
                    name: 'DepositTopUp',
                    path: 'DepositTopUp',
                    meta: {
                        title: '押金充值',
                    },
                    children: [
                        {
                            name: 'DepositTopUpAudit',
                            path: 'DepositTopUpAudit',
                            component: () => import('./UnlimitedAgents/DepositTopUp/DepositTopUpAudit/index.vue'),

                            meta: {
                                title: '押金充值审核',
                            },
                        },
                    ],
                },
                {
                    name: 'AgencyProfitAndLossStatement',
                    path: 'AgencyProfitAndLossStatement',
                    component: () => import('./UnlimitedAgents/AgencyProfitAndLossStatement/index.vue'),
                    meta: {
                        title: '代理盈亏报表',
                    },
                },
                {
                    name: 'StatementOfChangesInAgencyAccounts',
                    path: 'StatementOfChangesInAgencyAccounts',
                    component: () => import('./UnlimitedAgents/StatementOfChangesInAgencyAccounts/index.vue'),
                    meta: {
                        title: '代理账变报表',
                    },
                },
                {
                    name: 'AgentsCommissionStatement',
                    path: 'AgentsCommissionStatement',
                    component: () => import('./UnlimitedAgents/AgentsCommissionStatement/index.vue'),
                    meta: {
                        title: '代理佣金报表',
                    },
                },
                {
                    name: 'BankCardManagement',
                    path: 'BankCardManagement',
                    component: () => import('./UnlimitedAgents/BankCardManagement/index.vue'),
                    meta: {
                        title: '银行卡管理',
                    },
                },
                {
                    name: 'OnlineWithdrawalAccountManagement',
                    path: 'OnlineWithdrawalAccountManagement',
                    component: () => import('./UnlimitedAgents/OnlineWithdrawalAccountManagement/index.vue'),
                    meta: {
                        title: '线上提款账号管理',
                    },
                },
                {
                    name: 'RecordOfAgencyTransfers',
                    path: 'RecordOfAgencyTransfers',
                    component: () => import('./UnlimitedAgents/RecordOfAgencyTransfers/index.vue'),
                    meta: {
                        title: '代理转账记录',
                    },
                },
                {
                    name: 'MemberOverflowRequestReview',
                    path: 'MemberOverflowRequestReview',
                    meta: {
                        title: '会员溢出申请审核',
                    },
                    children: [
                        {
                            name: 'MembershipOverflowAffirmation',
                            path: 'MembershipOverflowAffirmation',
                            component: () => import('./UnlimitedAgents/MemberOverflowRequestReview/MembershipOverflowAffirmation/index.vue'),

                            meta: {
                                title: '会员溢申明',
                            },
                        },
                    ],
                },
            ],
        },
    ],
} as RouteType;
