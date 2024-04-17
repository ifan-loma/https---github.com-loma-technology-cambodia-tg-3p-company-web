<!--
 * @Author: your name
 * @Date: 2024-04-04 09:03:18
 * @LastEditors: your name
 * @LastEditTime: 2024-04-17 17:53:22
 * @Description:
 * @FilePath: \kk-merchant-web-vue\src\views\agentCenter\unlimitedAgents\MemberOverflowRequestReview\component\details\index.vue
-->
<script lang="tsx" setup>
    import { queryAgentOverflowGetAll } from '@/api';
    import { Audit } from '../../component';
    const { t } = useI18n();

    const loading = ref(false);
    const props = defineProps<{
        detailsModelShow: boolean;
        auditStatus: string;
        agentId: number;
    }>();

    const emit = defineEmits(['closeDrawer']);

    const show = computed(() => {
        if (props.detailsModelShow) getDetails();
        return props.detailsModelShow;
    });

    const auditShow = ref(false);
    const auditType = ref(0);
    const authHandle = (type: number) => {
        auditType.value = type;
        auditShow.value = true;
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
        agentAccount: undefined, //代理账户 agent account
        superiorAgent: undefined, //上级代理 Superior agent
        registerTime: undefined, // 注册时间 Registration time
        registerEnd: undefined, //注册端 Registration end
        lastLoginTime: undefined, //上次登录时间 Last Login Time
        remarks: undefined, //备注信息 Remarks
    });

    //溢出会员信息 Overflow membership information
    const overflowMemberInfo = ref({
        memberAccount: undefined, //会员账号 member account
        vipLevel: undefined, //VIP等级 VIP level
        registerTime: undefined, // 注册时间 Registration time
        registerEnd: undefined, //注册端 Registration end
        lastLoginTime: undefined, //上次登录时间 Last Login Time
        remarks: undefined, //备注信息 Remarks
    });

    //申请信息 Application Information
    const applicationInfo = ref({
        overflowMembership: undefined, //溢出会员 Overflow membership
        superiorAgent: undefined, //上级代理 Superior agent
        sponsoredLinks: undefined, //推广链接 	sponsored links
        promotionEquipment: 0, //推广设备 Promotion equipment
        applicationReason: undefined, //申请理由 Reason for application
        applicationDrawings: [] as any[], //申请附图 Application drawings
    });

    //审核信息 Review information
    const auditInfo = ref({
        auditor: undefined, //审核人
        auditTime: undefined, //审核时间
        remark: undefined, //审核备注
        auditStatus: undefined, //审核状态
    });
    //获取审核详情 Get review details
    const getDetails = async () => {
        loading.value = true;
        try {
            const res = await queryAgentOverflowGetAll({
                params: {
                    agentId: props.agentId,
                },
            });
            const data = res.datas.data?.[0];
            //代理账号信息 Agent account information
            agentAccountinfo.value = {
                agentAccount: data.requestedAgent.agentAccName, //代理账户 agent account
                superiorAgent: data.requestedAgent.parentAgentName, //上级代理 Superior agent
                registerTime: data.requestedAgent.registeredTime, // 注册时间 Registration time
                registerEnd: data.requestedAgent.registrationTerminal, //注册端 Registration end
                lastLoginTime: data.requestedAgent.lastLoginTime, //上次登录时间 Last Login Time
                remarks: data.requestedAgent.remark, //备注信息 Remarks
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

            //申请信息 Application Information
            applicationInfo.value = {
                overflowMembership: data.requestedAgent.agentAccName, //溢出会员 Overflow membership
                superiorAgent: data.requestedAgent.parentAgentName, //上级代理 Superior agent
                sponsoredLinks: data.promotionalLink, //推广链接 	sponsored links
                promotionEquipment: data.promotionalLinkSource, //推广设备 Promotion equipment
                applicationReason: data.requestRemark, //申请理由 Reason for application
                applicationDrawings: data.agentOverflowDocuments, //申请附图 Application drawings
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

    //推广设备
    const PROMOTIONEQUIPMENT = ref({
        1: 'Web',
        2: 'App',
        3: 'Mail',
        4: 'Message',
    });

    const closeDrawer = () => {
        emit('closeDrawer');
    };
</script>

<template>
    <n-drawer v-model:show="show" :resizable="true" :trap-focus="false" :block-scroll="false" to="#drawerTarget2" width="100%">
        <n-drawer-content>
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
                            <n-button type="error" @click="authHandle(3)">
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
                        <span class="flex justify-center">{{ agentAccountinfo.agentAccount ?? '-' }}</span>
                    </n-descriptions-item>
                    <n-descriptions-item :label="$t('上级代理')">
                        <span class="flex justify-center">{{ agentAccountinfo.superiorAgent ?? '-' }}</span>
                    </n-descriptions-item>
                    <n-descriptions-item :label="$t('注册时间')">
                        <span class="flex justify-center">{{ agentAccountinfo.registerTime ?? '-' }}</span>
                    </n-descriptions-item>
                    <n-descriptions-item :label="$t('注册端')">
                        <span class="flex justify-center">{{ agentAccountinfo.registerEnd ?? '-' }}</span>
                    </n-descriptions-item>
                    <n-descriptions-item :label="$t('上次登录时间')">
                        <span class="flex justify-center">{{ agentAccountinfo.lastLoginTime ?? '-' }}</span>
                    </n-descriptions-item>
                    <n-descriptions-item :label="$t('备注信息')">
                        <span class="flex justify-center">{{ agentAccountinfo.remarks ?? '-' }}</span>
                    </n-descriptions-item>
                </n-descriptions>
                <CustomDivider />
                <n-descriptions :title="$t('溢出会员信息')" bordered :column="6" label-align="center">
                    <n-descriptions-item :label="$t('会员账号')">
                        <span class="flex justify-center">{{ overflowMemberInfo.memberAccount ?? '-' }}</span>
                    </n-descriptions-item>
                    <n-descriptions-item :label="$t('VIP等级')">
                        <span class="flex justify-center">{{ overflowMemberInfo.vipLevel ?? '-' }}</span>
                    </n-descriptions-item>
                    <n-descriptions-item :label="$t('注册时间')">
                        <span class="flex justify-center">{{ overflowMemberInfo.registerTime ?? '-' }}</span>
                    </n-descriptions-item>
                    <n-descriptions-item :label="$t('注册端')">
                        <span class="flex justify-center">{{ overflowMemberInfo.registerEnd ?? '-' }}</span>
                    </n-descriptions-item>
                    <n-descriptions-item :label="$t('上次登录时间')">
                        <span class="flex justify-center">{{ overflowMemberInfo.lastLoginTime ?? '-' }}</span>
                    </n-descriptions-item>
                    <n-descriptions-item :label="$t('备注信息')">
                        <span class="flex justify-center">{{ overflowMemberInfo.remarks ?? '-' }}</span>
                    </n-descriptions-item>
                </n-descriptions>
                <CustomDivider />

                <n-descriptions :title="$t('申请信息')" label-placement="left">
                    <n-descriptions-item :label="$t('溢出会员')">{{ applicationInfo.overflowMembership ?? '-' }}</n-descriptions-item>
                    <n-descriptions-item :label="$t('上级代理')">{{ applicationInfo.superiorAgent ?? '-' }}</n-descriptions-item>
                    <n-descriptions-item :label="$t('推广链接')">
                        <a target="_blank" :href="applicationInfo.sponsoredLinks" class="hover:text-green-600">
                            {{ applicationInfo.sponsoredLinks ?? '-' }}
                        </a>
                    </n-descriptions-item>
                    <n-descriptions-item :label="$t('推广设备')" :span="1">
                        {{ applicationInfo.promotionEquipment ? PROMOTIONEQUIPMENT[applicationInfo.promotionEquipment] : '-' }}
                    </n-descriptions-item>
                    <n-descriptions-item :label="$t('申请理由')" :span="2">{{ applicationInfo.applicationReason ?? '-' }}</n-descriptions-item>
                    <n-descriptions-item :label="$t('申请附图')" :span="3">
                        <n-space>
                            <n-image
                                lazy
                                width="100"
                                height="100"
                                :src="item.documentPath"
                                v-for="(item, index) in applicationInfo.applicationDrawings"
                                :key="index" />
                        </n-space>
                    </n-descriptions-item>
                </n-descriptions>
                <CustomDivider />
                <n-descriptions :title="$t('审核信息')" label-placement="left">
                    <n-descriptions-item :label="$t('审核人')">{{ auditInfo.auditor ?? '-' }}</n-descriptions-item>
                    <n-descriptions-item :label="$t('审核时间')">{{ auditInfo.auditTime ?? '-' }}</n-descriptions-item>
                    <n-descriptions-item :label="$t('备注')">{{ auditInfo.remark ?? '-' }}</n-descriptions-item>
                    <n-descriptions-item :label="$t('审核状态')" :span="1">
                        <n-button text :type="auditInfo.auditStatus ? OVERFLOWSTATUSTYPE[auditInfo.auditStatus] : ''" tag="span" class="cursor-text">
                            {{ auditInfo.auditStatus ? OVERFLOWSTATUS[auditInfo.auditStatus] : '-' }}
                        </n-button>
                    </n-descriptions-item>
                </n-descriptions>
            </div>
        </n-drawer-content>

        <Audit v-model:show="auditShow" :agentId="agentId" :auditType="auditType" />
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
