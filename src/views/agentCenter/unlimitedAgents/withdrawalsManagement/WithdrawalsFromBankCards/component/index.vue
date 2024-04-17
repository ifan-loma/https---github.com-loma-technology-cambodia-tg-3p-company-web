<!--
 * @Author: your name
 * @Date: 2024-04-04 09:03:18
 * @LastEditors: your name
 * @LastEditTime: 2024-04-17 17:55:18
 * @Description:
 * @FilePath: \kk-merchant-web-vue\src\views\agentCenter\unlimitedAgents\withdrawalsManagement\WithdrawalsFromBankCards\component\index.vue
-->
<script lang="tsx" setup>
    import { queryFindAllFinancialWithdrawalDisbursement } from '@/api';
    import { AuditModel } from '../../components';
    const { t } = useI18n();
    const route = useRoute();

    const props = defineProps<{
        detailsModelShow: boolean;
        id: number;
        auditStatus: string;
    }>();

    const emit = defineEmits(['closeDrawer']);

    const show = computed(() => {
        if (props.detailsModelShow) getDetails();
        return props.detailsModelShow;
    });

    const loading = ref(false);
    const auditShow = ref(false);
    const auditType = ref(0);

    const authHandle = (type: number) => {
        auditShow.value = true;
        auditType.value = type;
    };

    const OVERFLOWSTATUS = reactive({
        '1': t('待审核'),
        '2': t('审核通过'),
        '3': t('审核拒绝'),
    });

    const OVERFLOWSTATUSTYPE = reactive({
        '1': 'info',
        '2': 'success',
        '3': 'error',
    });

    //代理账号信息 Agent account information
    const agentAccountinfo = ref({
        userAccount: undefined, //代理账号 agent account
        userName: undefined, //代理姓名 Agent name
        superiorAgent: undefined, // 上级代理 Superior agent
        bindBankCardNumber: undefined, //绑定银行卡数量 Number of bound bank cards
        remarks: undefined, //备注信息 Remarks
    });

    //本次提款信息 Overflow membership information
    const overflowMemberInfo = ref({
        memberAccount: undefined, //会员账号 member account
        vipLevel: undefined, //VIP等级 VIP level
        registerTime: undefined, // 注册时间 Registration time
        registerEnd: undefined, //注册端 Registration end
        lastLoginTime: undefined, //上次登录时间 Last Login Time
        remarks: undefined, //备注信息 Remarks
    });

    //审核信息 Review information
    const auditInfo = ref({
        auditor: undefined, //审核人
        auditTime: undefined, //审核时间
        auditStatus: undefined, //审核状态
        remark: undefined, //审核备注
    });

    //获取审核详情 Get review details
    const getDetails = async () => {
        loading.value = true;
        try {
            const res = await queryFindAllFinancialWithdrawalDisbursement({
                params: {
                    pageNum: 1,
                    pageSize: 20,
                    userAccount: '', //会员账号
                    orderId: route.query.orderId, //订单号
                    accountType: 1, //1 银行提现 2 虚拟币 3 汇旺支付 4 本金提现
                    auditStatus: 6, //审核状态 1 待审核 2 审核通过 3 审核拒绝 6 全部
                    orderStatus: 6, //订单状态 1 待出款2 已出款 3 出款失败 6 全部
                    lockOrderStatus: 6, //锁单状态 0 未锁单 1 已锁单 6 全部
                    createStartDate: '', //申请开始时间
                    createEndDate: '', //申请结束时间
                },
            });
            const data = res.datas.data?.[0];
            //代理账号信息 Agent account information
            agentAccountinfo.value = {
                userAccount: data.userAccount, //代理账号 agent account
                userName: data.userName, //代理姓名 Agent name
                superiorAgent: data.superiorAgent, // 上级代理 Superior agent
                bindBankCardNumber: data.bindBankCardNumber, //绑定银行卡数量 Number of bound bank cards
                remarks: data.remarks, //备注信息 Remarks
            };
            //溢出会员信息 Overflow membership information
            overflowMemberInfo.value = {
                memberAccount: data.overflowAgent.agentAccName, //会员账号 member account
                vipLevel: data.overflowAgent.agentLevel, //VIP等级 VIP level
                registerTime: data.overflowAgent.registeredTime, // 注册时间 Registration time
                registerEnd: data.overflowAgent.registrationTerminal, //注册端 Registration end
                lastLoginTime: data.overflowAgent.lastLoginTime, //上次登录时间 Last Login Time
                remarks: data.overflowAgent.remark, //备注信息 Remarks
            };

            //审核信息 Review information
            auditInfo.value = {
                auditor: data.firstTrialCompletedBy ?? '-', //审核人 reviewer
                auditTime: data.firstTrialCompletionTime ?? '-', //审核时间  review time
                remark: data.firstTrialRemark ?? '-', //审核备注 Review remarks
                auditStatus: data.overflowStatus ?? '-', //审核状态 Approval Status
            };
        } finally {
            loading.value = false;
        }
    };

    const closeDrawer = () => {
        emit('closeDrawer');
    };
</script>

<template>
    <n-drawer v-model:show="show" :show-mask="false" :resizable="true" :trap-focus="false" :block-scroll="false" to="#drawerTarget" width="100%">
        <n-drawer-content :header-style="{ width: '100%' }">
            <template #header>
                <n-space justify="space-between" align="center">
                    <n-h3 class="font-bold m-0">{{ t('代理提现审核详情') }}</n-h3>
                    <n-space>
                        <n-button type="default" @click="closeDrawer">
                            <template #icon>
                                <TheIcon icon="ant-design:arrow-left-outlined" />
                            </template>
                            {{ $t('返回') }}
                        </n-button>
                        <n-space v-if="auditStatus === 'audit'">
                            <n-button type="success" @click="authHandle(2)">
                                <template #icon>
                                    <TheIcon icon="ant-design:audit-outlined" />
                                </template>
                                {{ $t('审核通过') }}
                            </n-button>
                            <n-button type="error" @click="authHandle(3)" v-if="auditStatus === 'audit'">
                                <template #icon>
                                    <TheIcon icon="ant-design:audit-outlined" />
                                </template>
                                {{ $t('审核拒绝') }}
                            </n-button>
                        </n-space>
                    </n-space>
                </n-space>
            </template>
            <div v-if="loading" class="flex justify-center mt-120">
                <TheIcon icon="svg-spinners:bars-scale" :size="50" color="green"></TheIcon>
            </div>
            <div v-else>
                <n-descriptions :title="$t('代理账号信息')" bordered :column="6" label-align="center">
                    <n-descriptions-item :label="$t('代理账号')">
                        <span class="flex justify-center">{{ agentAccountinfo.userAccount ?? '-' }}</span>
                    </n-descriptions-item>
                    <n-descriptions-item :label="$t('代理姓名')">
                        <span class="flex justify-center">{{ agentAccountinfo.userName ?? '-' }}</span>
                    </n-descriptions-item>
                    <n-descriptions-item :label="$t('上级代理')">
                        <span class="flex justify-center">{{ agentAccountinfo.superiorAgent ?? '-' }}</span>
                    </n-descriptions-item>
                    <n-descriptions-item :label="$t('绑定银行卡数量')">
                        <span class="flex justify-center">{{ agentAccountinfo.superiorAgent ?? '-' }}</span>
                    </n-descriptions-item>
                    <n-descriptions-item :label="$t('备注')">
                        <span class="flex justify-center">{{ agentAccountinfo.superiorAgent ?? '-' }}</span>
                    </n-descriptions-item>
                </n-descriptions>
                <CustomDivider />
                <n-descriptions :title="$t('本次提款信息')" bordered :column="6" label-align="center">
                    <n-descriptions-item :label="$t('订单号')">
                        <span class="flex justify-center">{{ overflowMemberInfo.memberAccount ?? '-' }}</span>
                    </n-descriptions-item>
                    <n-descriptions-item :label="$t('银行名称')">
                        <span class="flex justify-center">{{ overflowMemberInfo.vipLevel ?? '-' }}</span>
                    </n-descriptions-item>
                    <n-descriptions-item :label="$t('姓名')">
                        <span class="flex justify-center">{{ overflowMemberInfo.registerTime ?? '-' }}</span>
                    </n-descriptions-item>
                    <n-descriptions-item :label="$t('银行卡号')">
                        <span class="flex justify-center">{{ overflowMemberInfo.registerEnd ?? '-' }}</span>
                    </n-descriptions-item>
                    <n-descriptions-item :label="$t('提现金额')">
                        <span class="flex justify-center">{{ overflowMemberInfo.lastLoginTime ?? '-' }}</span>
                    </n-descriptions-item>
                    <n-descriptions-item :label="$t('申请时间')">
                        <span class="flex justify-center">{{ overflowMemberInfo.remarks ?? '-' }}</span>
                    </n-descriptions-item>
                </n-descriptions>
                <CustomDivider />
                <n-descriptions :title="$t('审核信息')" label-placement="left">
                    <n-descriptions-item :label="$t('审核人')">{{ auditInfo.auditor ?? '-' }}</n-descriptions-item>
                    <n-descriptions-item :label="$t('审核时间')">{{ auditInfo.auditTime ?? '-' }}</n-descriptions-item>
                    <n-descriptions-item :label="$t('审核状态')" :span="1">
                        <n-button text :type="auditInfo.auditStatus ? OVERFLOWSTATUSTYPE[auditInfo.auditStatus] : ''" tag="span" class="cursor-text">
                            {{ auditInfo.auditStatus ? OVERFLOWSTATUS[auditInfo.auditStatus] : '-' }}
                        </n-button>
                    </n-descriptions-item>
                    <n-descriptions-item :label="$t('备注')">{{ auditInfo.remark ?? '-' }}</n-descriptions-item>
                </n-descriptions>
            </div>
        </n-drawer-content>

        <AuditModel v-model:show="auditShow" :id="id" :auditType="auditType" />
    </n-drawer>
</template>
<style scoped lang="scss">
    :deep(.n-drawer-header__main) {
        width: 100%;
    }
    :deep(.n-descriptions-table-header) {
        width: 240px;
    }
</style>
