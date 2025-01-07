<script lang="tsx" setup>
    import { addAgent, queryMerchantAgentList } from '@/api';
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import { type FormRules } from 'naive-ui';

    interface Props {
        show: boolean;
        proxymodeList: any;
        curItemdetail: any;
    }

    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
        (e: 'agentList', datas: any): void;
    }

    const PARAMS = {
        id: undefined,
        parentAgentId: null,
        agentAccount: '', //代理名称
        proxyTiers: 1,
        proxyModeType: '0', //代理模型（0佣金模式、1占成模式) - Agency Model (0 Commission Model, 1 Commission Model)
        commissionRatio: 0, //佣金比例或占成比例 - Commission Ratio
        depositAmount: 0, //押金 - Deposit Amount
        proxyRestrictionTiers: 3, //代理限制层级（佣金模式默认3级、占成模式默认无限 0无限) - Agent Restriction level (3 levels by default for commission mode, unlimited by default for commission mode 0 unlimited)
    };

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const { t } = useI18n();
    const { setModalLoading, modalLoading, showModal } = useCustomModal(props, emit);
    const { formRef, submit } = useCustomForm();
    const { params } = useParams<any>(PARAMS, props);

    const rules: FormRules = {
        agentAccount: [{ required: true, message: t('The_proxy_name_cannot_be_empty'), trigger: ['blur', 'input'] }],
        proxyModeType: [{ required: true, message: t('agent_model_cannot'), trigger: ['blur', 'input'], type: 'number' }],
        commissionRatio: [{ required: true, message: t('commission_rate'), trigger: ['blur', 'input'], type: 'number' }],
        depositAmount: [{ required: true, message: t('deposit_cannot'), trigger: ['blur', 'change'], type: 'number' }],
        proxyRestrictionTiers: [{ required: true, message: t('agent_level_cannot'), trigger: ['blur', 'change'], type: 'number' }],
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            const { datas } = await addAgent({ params: params.value });
            window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
            showModal.value = false;
            emit('getData');
            emit('agentList', datas);
        } finally {
            setModalLoading(false);
        }
    };

    const handleInit = () => {
        getAgentList();
        if (props.curItemdetail.id) {
            params.value = {
                id: props.curItemdetail.id,
                parentAgentId: props.curItemdetail.parentAgentId.toString() === '0' ? null : props.curItemdetail.parentAgentId,
                agentAccount: props.curItemdetail.agentAccount,
                proxyModeType: props.curItemdetail.proxyModeType,
                commissionRatio: props.curItemdetail.commissionRatio,
                depositAmount: props.curItemdetail.depositAmount,
                proxyRestrictionTiers: props.curItemdetail.proxyRestrictionTiers || 0,
                proxyTiers: props.curItemdetail.proxyTiers,
                remainingAmount: props.curItemdetail.remainingAmount,
            };
        } else {
            params.value = {
                id: undefined,
                parentAgentId: null,
                agentAccount: '',
                proxyModeType: 0,
                commissionRatio: 0,
                depositAmount: 0,
                proxyRestrictionTiers: 3,
                proxyTiers: 1,
            };
        }
    };

    const newAgentOptions = ref<any[]>([]);
    const getAgentList = async () => {
        newAgentOptions.value = [];
        try {
            const { datas } = await queryMerchantAgentList();
            datas &&
                datas.forEach((item: any) => {
                    newAgentOptions.value.push({
                        label: item.agentAccName,
                        value: item.id,
                    });
                });
        } catch (err) {
            console.error(err);
        }
    };

    //代理模型切换
    const proxyModeTypeChange = () => {
        params.value.depositAmount = undefined;
        params.value.commissionRatio = 0;
        params.value.proxyRestrictionTiers = params.value.proxyModeType.toString() === '0' ? 3 : 3;
    };

    watch(
        () => showModal.value,
        () => {
            handleInit();
        },
    );
</script>

<template>
    <n-drawer v-model:show="showModal" width="580" :mask-closable="false">
        <n-drawer-content :title="params.id ? $t('edit_agent') : $t('add_new_agent')" closable>
            <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData" label-placement="top" label-align="left">
                <n-form-item path="agentAccount" :label="$t('Agent_Name')">
                    <n-input v-model:value="params.agentAccount" :placeholder="$t('Agent_Name')" clearable></n-input>
                </n-form-item>
                <n-form-item :label="$t('remaining_deposit')" v-if="params.id">
                    <span class="font-bold">{{ params.remainingAmount }}</span>
                </n-form-item>
                <n-form-item :label="$t('Agent')" path="parentAgentId">
                    <n-select
                        v-model:value="params.parentAgentId"
                        :disabled="params.id ? true : false"
                        filterable
                        :options="newAgentOptions"
                        clearable
                        :placeholder="$t('Agent')" />
                </n-form-item>
                <n-form-item :label="$t('agent_level')">
                    <span class="font-bold">{{ params.proxyTiers }}</span>
                </n-form-item>
                <n-form-item path="proxyModeType" :label="$t('agent_model')">
                    <n-select
                        v-model:value="params.proxyModeType"
                        :disabled="params.id ? true : false"
                        :options="proxymodeList"
                        @update:value="proxyModeTypeChange" />
                </n-form-item>
                <n-form-item path="commissionRatio" :label="$t('Commission_occupying_ratio')">
                    <n-input-number
                        class="w-100%"
                        :min="0"
                        :max="100"
                        v-model:value="params.commissionRatio"
                        :placeholder="proxymodeList.filter((i:any) => i.value === params.proxyModeType)[0].label">
                        <template #suffix>%</template>
                    </n-input-number>
                </n-form-item>
                <n-form-item path="proxyRestrictionTiers" :label="$t('Restricted_level')">
                    <n-input-number
                        class="w-100%"
                        :min="1"
                        :disabled="props.curItemdetail.parentAgentId ? true : false"
                        v-model:value="params.proxyRestrictionTiers"
                        :placeholder="$t('Restricted_level')"
                        clearable />
                </n-form-item>
                <n-form-item path="depositAmount" :label="$t('deposit')" v-if="params.proxyModeType === 1">
                    <n-input-number
                        class="w-100%"
                        :min="0"
                        v-model:value="params.depositAmount"
                        :placeholder="$t('deposit')"
                        clearable
                        :show-button="false" />
                </n-form-item>
            </CustomForm>
            <template #footer>
                <div class="w-100% f-c-c">
                    <n-button type="primary" @click="submit" :loading="modalLoading">
                        <template #icon>
                            <TheIcon icon="ant-design:save-outlined" />
                        </template>
                        {{ $t('save') }}
                    </n-button>
                </div>
            </template>
        </n-drawer-content>
    </n-drawer>
</template>
