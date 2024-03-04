import { RouteType } from '~/types/router';

const Layout = () => import('@/layout/index.vue');

export default {
    name: 'fundsManagement',
    path: '/fundsManagement',
    component: Layout,
    redirect: '/fundsManagement/ConfigurationOfOfflinePaymentInAndOut',
    meta: {
        title: '资金管理',
        order: 4,
    },
    children: [
        {
            name: 'ConfigurationOfOfflinePaymentInAndOut',
            path: 'ConfigurationOfOfflinePaymentInAndOut',
            meta: {
                title: '线下出入款配置',
            },
            children: [
                {
                    name: 'BankAccessSetup',
                    path: 'BankAccessSetup',
                    component: () => import('./ConfigurationOfOfflinePaymentInAndOut/BankAccessSetup/index.vue'),
                    meta: {
                        title: '银行通道设置',
                    },
                },
                {
                    name: 'ReceivingBankCardManagement',
                    path: 'ReceivingBankCardManagement',
                    component: () => import('./ConfigurationOfOfflinePaymentInAndOut/ReceivingBankCardManagement/index.vue'),
                    meta: {
                        title: '收款银行卡管理',
                    },
                },
            ],
        },
        {
            name: 'OnlinePaymentConfiguration',
            path: 'OnlinePaymentConfiguration',
            meta: {
                title: '线上出入款配置',
            },
            children: [
                {
                    name: 'PayerManagement',
                    path: 'PayerManagement',
                    component: () => import('./OnlinePaymentConfiguration/PayerManagement/index.vue'),
                    meta: {
                        title: '支付商管理',
                    },
                },
                {
                    name: 'DepositTabConfiguration',
                    path: 'DepositTabConfiguration',
                    component: () => import('./OnlinePaymentConfiguration/DepositTabConfiguration/index.vue'),
                    meta: {
                        title: '存款页签配置',
                    },
                },
                {
                    name: 'OnlineDepositTypeManagement',
                    path: 'OnlineDepositTypeManagement',
                    component: () => import('./OnlinePaymentConfiguration/OnlineDepositTypeManagement/index.vue'),
                    meta: {
                        title: '存款页签配置',
                    },
                },
                {
                    name: 'OnlineDepositTypeManagement',
                    path: 'OnlineDepositTypeManagement',
                    component: () => import('./OnlinePaymentConfiguration/OnlineDepositTypeManagement/index.vue'),
                    meta: {
                        title: '线上存款类型管理',
                    },
                },
                {
                    name: 'DepositCorridorManagement',
                    path: 'DepositCorridorManagement',
                    component: () => import('./OnlinePaymentConfiguration/DepositCorridorManagement/index.vue'),
                    meta: {
                        title: '存款通道管理',
                    },
                },
                {
                    name: 'OnlinePayoutChannelManagement',
                    path: 'OnlinePayoutChannelManagement',
                    component: () => import('./OnlinePaymentConfiguration/OnlinePayoutChannelManagement/index.vue'),
                    meta: {
                        title: '线上出款通道管理',
                    },
                },
                {
                    name: 'IncomingChannelNameManagement',
                    path: 'IncomingChannelNameManagement',
                    component: () => import('./OnlinePaymentConfiguration/IncomingChannelNameManagement/index.vue'),
                    meta: {
                        title: '入款通道名称管理',
                    },
                },
                {
                    name: 'masterControlTripartitePayoutChannelManagement',
                    path: 'masterControlTripartitePayoutChannelManagement',
                    component: () => import('./OnlinePaymentConfiguration/masterControlTripartitePayoutChannelManagement/index.vue'),
                    meta: {
                        title: '总控三方出款通道管理',
                    },
                },
                {
                    name: 'MemberChargeChannelConfiguration',
                    path: 'MemberChargeChannelConfiguration',
                    component: () => import('./OnlinePaymentConfiguration/MemberChargeChannelConfiguration/index.vue'),
                    meta: {
                        title: '会员充提渠道配置',
                    },
                },
            ],
        },
        {
            name: 'AmountsAddedToOrSubtractedFromFunds',
            path: 'AmountsAddedToOrSubtractedFromFunds',
            meta: {
                title: '资金加减金额',
            },
            children: [
                {
                    name: 'ManualMembershipIncrease',
                    path: 'ManualMembershipIncrease',
                    component: () => import('./AmountsAddedToOrSubtractedFromFunds/ManualMembershipIncrease/index.vue'),
                    meta: {
                        title: '会员人工加额',
                    },
                },
                {
                    name: 'memberManualDeductions',
                    path: 'memberManualDeductions',
                    component: () => import('./AmountsAddedToOrSubtractedFromFunds/memberManualDeductions/index.vue'),
                    meta: {
                        title: '会员人工减额',
                    },
                },
            ],
        },
        {
            name: 'FundingReview',
            path: 'FundingReview',
            meta: {
                title: '资金审核',
            },
            children: [
                {
                    name: 'WithdrawalReviewInstructions',
                    path: 'WithdrawalReviewInstructions',
                    component: () => import('./FundingReview/WithdrawalReviewInstructions/index.vue'),
                    meta: {
                        title: '提款审核说明',
                    },
                },
                {
                    name: 'MemberWithdrawalAudit',
                    path: 'MemberWithdrawalAudit',
                    component: () => import('./FundingReview/MemberWithdrawalAudit/index.vue'),
                    meta: {
                        title: '会员提款审核',
                    },
                },
                {
                    name: 'MembershipIncreaseAudit',
                    path: 'MembershipIncreaseAudit',
                    component: () => import('./FundingReview/MembershipIncreaseAudit/index.vue'),
                    meta: {
                        title: '会员加额审核',
                    },
                },
            ],
        },
        {
            name: 'FundingAuditRecord',
            path: 'FundingAuditRecord',
            meta: {
                title: '会员审核记录',
            },
            children: [
                {
                    name: 'MemberWithdrawalAuditRecord',
                    path: 'MemberWithdrawalAuditRecord',
                    component: () => import('./FundingAuditRecord/MemberWithdrawalAuditRecord/index.vue'),
                    meta: {
                        title: '会员提款审核记录',
                    },
                },
                {
                    name: 'RecordOfMembersManualIncreaseAudit',
                    path: 'RecordOfMembersManualIncreaseAudit',
                    component: () => import('./FundingAuditRecord/RecordOfMembersManualIncreaseAudit/index.vue'),
                    meta: {
                        title: '会员人工加额审核记录',
                    },
                },
            ],
        },
        {
            name: 'FinanceOfflineDisbursements',
            path: 'FinanceOfflineDisbursements',
            component: () => import('./FinanceOfflineDisbursements/index.vue'),
            meta: {
                title: '财务线下出款',
            },
        },
        {
            name: 'FinancialDisbursementRecords',
            path: 'FinancialDisbursementRecords',
            component: () => import('./FinancialDisbursementRecords/index.vue'),
            meta: {
                title: '财务出款记录',
            },
            isHidden: true,
        },
    ],
} as RouteType;
