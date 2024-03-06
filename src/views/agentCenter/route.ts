import { RouteType } from '~/types/router';

const Layout = () => import('@/layout/index.vue');

export default {
    name: 'agentCenter',
    path: '/agentCenter',
    component: Layout,
    meta: {
        title: '代理中心',
        order: 3,
    },
    children: [
        {
            name: 'threeTierAgency',
            path: 'threeTierAgency',
            meta: {
                title: '三层代理',
            },
            children: [
                {
                    name: 'agencyManagement',
                    path: 'agencyManagement',
                    component: () => import('./threeTierAgency/agencyManagement/index.vue'),
                    meta: {
                        title: '代理管理',
                    },
                },
                {
                    name: 'agentDetails',
                    path: 'agentDetails',
                    component: () => import('./threeTierAgency/agentDetails/index.vue'),
                    meta: {
                        title: '代理详情',
                        activeMenu: 'agencyManagement',
                    },
                    isHidden: true,
                },
                {
                    name: 'consolidatedReport',
                    path: 'consolidatedReport',
                    component: () => import('./threeTierAgency/consolidatedReport/index.vue'),
                    meta: {
                        title: '综合报表',
                    },
                },
                {
                    name: 'dailySettlementDetails',
                    path: 'dailySettlementDetails',
                    component: () => import('./threeTierAgency/dailySettlementDetails/index.vue'),
                    meta: {
                        title: '每日结算细节',
                        activeMenu: 'consolidatedReport',
                    },
                    isHidden: true,
                },
                {
                    name: 'operationRecord',
                    path: 'operationRecord',
                    component: () => import('./threeTierAgency/operationRecord/index.vue'),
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
                    name: 'agentCenterAgentList',
                    path: 'agentCenterAgentList',
                    component: () => import('./unlimitedAgents/agentCenterAgentList/index.vue'),
                    meta: {
                        title: '代理列表',
                    },
                },
                {
                    name: 'agentAudit',
                    path: 'agentAudit',
                    component: () => import('./unlimitedAgents/agentAudit/index.vue'),
                    meta: {
                        title: '代理审核',
                    },
                },
                {
                    name: 'quotaManagement',
                    path: 'quotaManagement',
                    component: () => import('./unlimitedAgents/quotaManagement/index.vue'),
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
                    children: [
                        {
                            name: 'WithdrawalsFromBankCards',
                            path: 'WithdrawalsFromBankCards',
                            component: () => import('./unlimitedAgents/withdrawalsManagement/WithdrawalsFromBankCards/index.vue'),

                            meta: {
                                title: '银行卡提现',
                            },
                        },
                        {
                            name: 'VirtualCoinWithdrawal',
                            path: 'VirtualCoinWithdrawal',
                            component: () => import('./unlimitedAgents/withdrawalsManagement/VirtualCoinWithdrawal/index.vue'),

                            meta: {
                                title: '虚拟币提现',
                            },
                        },
                        {
                            name: 'HuiOne',
                            path: 'HuiOne',
                            component: () => import('./unlimitedAgents/withdrawalsManagement/HuiOne/index.vue'),
                            meta: {
                                title: 'HUIONE',
                            },
                        },
                        {
                            name: 'WithdrawalOfDepositPrincipal',
                            path: 'WithdrawalOfDepositPrincipal',
                            component: () => import('./unlimitedAgents/withdrawalsManagement/WithdrawalOfDepositPrincipal/index.vue'),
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
                            component: () => import('./unlimitedAgents/DepositTopUp/DepositTopUpAudit/index.vue'),

                            meta: {
                                title: '押金充值审核',
                            },
                        },
                    ],
                },
                {
                    name: 'AgencyProfitAndLossStatement',
                    path: 'AgencyProfitAndLossStatement',
                    component: () => import('./unlimitedAgents/AgencyProfitAndLossStatement/index.vue'),
                    meta: {
                        title: '代理盈亏报表',
                    },
                },
                {
                    name: 'StatementOfChangesInAgencyAccounts',
                    path: 'StatementOfChangesInAgencyAccounts',
                    component: () => import('./unlimitedAgents/StatementOfChangesInAgencyAccounts/index.vue'),
                    meta: {
                        title: '代理账变报表',
                    },
                },
                {
                    name: 'AgentsCommissionStatement',
                    path: 'AgentsCommissionStatement',
                    component: () => import('./unlimitedAgents/AgentsCommissionStatement/index.vue'),
                    meta: {
                        title: '代理佣金报表',
                    },
                },
                {
                    name: 'BankCardManagement',
                    path: 'BankCardManagement',
                    component: () => import('./unlimitedAgents/BankCardManagement/index.vue'),
                    meta: {
                        title: '银行卡管理',
                    },
                },
                {
                    name: 'OnlineWithdrawalAccountManagement',
                    path: 'OnlineWithdrawalAccountManagement',
                    component: () => import('./unlimitedAgents/OnlineWithdrawalAccountManagement/index.vue'),
                    meta: {
                        title: '线上提款账号管理',
                    },
                },
                {
                    name: 'RecordOfAgencyTransfers',
                    path: 'RecordOfAgencyTransfers',
                    component: () => import('./unlimitedAgents/RecordOfAgencyTransfers/index.vue'),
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
                            component: () => import('./unlimitedAgents/MemberOverflowRequestReview/MembershipOverflowAffirmation/index.vue'),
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
