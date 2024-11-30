<script lang="ts" setup>
    import { postsaveapplicationSetting } from '@/api';
    import { useCustomForm, useLoading, useParams } from '@/hooks';
    import type { FormRules } from 'naive-ui';

    const { loading, setLoading } = useLoading();
    interface Props {
        label: string;
        curItemdetail: any;
    }
    interface Emits {
        (e: 'getData'): void;
    }
    const PARAMS = {
        commissionSwitch: true,
        agentRebateLevel1: null,
        agentRebateLevel2: null,
        agentRebateLevel3: null,
        rechargeCommissionSwitch: true,
        agentRechargeRebateLevel1: null,
        agentRechargeRebateLevel2: null,
        agentRechargeRebateLevel3: null,
        profitCommissionSwitch: true,
        agentProfitRebateLevel1: null,
        agentProfitRebateLevel2: null,
        agentProfitRebateLevel3: null,
    };
    const { t } = useI18n();
    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const { formRef, submit } = useCustomForm();
    const { params } = useParams<any>(PARAMS, props);

    const rules: FormRules = {
        agentRebateLevel1: [{ required: true, message: t('please_enter'), trigger: ['blur', 'input'], type: 'number' }],
        agentRebateLevel2: [{ required: true, message: t('please_enter'), trigger: ['blur', 'input'], type: 'number' }],
        agentRebateLevel3: [{ required: true, message: t('please_enter'), trigger: ['blur', 'input'], type: 'number' }],
        agentRechargeRebateLevel1: [{ required: true, message: t('please_enter'), trigger: ['blur', 'input'], type: 'number' }],
        agentRechargeRebateLevel2: [{ required: true, message: t('please_enter'), trigger: ['blur', 'input'], type: 'number' }],
        agentRechargeRebateLevel3: [{ required: true, message: t('please_enter'), trigger: ['blur', 'input'], type: 'number' }],
        agentProfitRebateLevel1: [{ required: true, message: t('please_enter'), trigger: ['blur', 'input'], type: 'number' }],
        agentProfitRebateLevel2: [{ required: true, message: t('please_enter'), trigger: ['blur', 'input'], type: 'number' }],
        agentProfitRebateLevel3: [{ required: true, message: t('please_enter'), trigger: ['blur', 'input'], type: 'number' }],
    };

    const postData = async () => {
        setLoading(true);
        try {
            await postsaveapplicationSetting('PLAYER_REBATE_CONFIG')({ params: params.value });
            window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
            emit('getData');
        } finally {
            setLoading(false);
        }
    };
    const _gerateParams = () => {
        params.value.commissionSwitch = props.curItemdetail.commissionSwitch;
        params.value.agentRebateLevel1 = Number(props.curItemdetail.agentRebateLevel1);
        params.value.agentRebateLevel2 = Number(props.curItemdetail.agentRebateLevel2);
        params.value.agentRebateLevel3 = Number(props.curItemdetail.agentRebateLevel3);
        params.value.rechargeCommissionSwitch = props.curItemdetail.rechargeCommissionSwitch;
        params.value.agentRechargeRebateLevel1 = Number(props.curItemdetail.agentRechargeRebateLevel1);
        params.value.agentRechargeRebateLevel2 = Number(props.curItemdetail.agentRechargeRebateLevel2);
        params.value.agentRechargeRebateLevel3 = Number(props.curItemdetail.agentRechargeRebateLevel3);
        params.value.profitCommissionSwitch = props.curItemdetail.profitCommissionSwitch;
        params.value.agentProfitRebateLevel1 = Number(props.curItemdetail.agentProfitRebateLevel1);
        params.value.agentProfitRebateLevel2 = Number(props.curItemdetail.agentProfitRebateLevel2);
        params.value.agentProfitRebateLevel3 = Number(props.curItemdetail.agentProfitRebateLevel3);
    };

    watch(
        () => props.curItemdetail,
        n => {
            if (n) {
                _gerateParams();
            }
        },
        {
            deep: true,
        },
    );

    const switchChange = (type: any) => {
        if (type === 1 && params.value.commissionSwitch) {
            params.value.profitCommissionSwitch = false;
            params.value.rechargeCommissionSwitch = false;
        } else if (type === 2 && params.value.profitCommissionSwitch) {
            params.value.commissionSwitch = false;
            params.value.rechargeCommissionSwitch = false;
        } else if (type === 3 && params.value.rechargeCommissionSwitch) {
            params.value.profitCommissionSwitch = false;
            params.value.commissionSwitch = false;
        }
    };
</script>

<template>
    <n-card class="flex-1 p-5">
        <n-space vertical size="large">
            <h1 class="flex-y-center text-20 mb-25">
                <TheIcon icon="ant-design:info-circle-outlined" :size="22" class="mr-6" />
                <span class="mr-24">{{ props.label }}</span>
            </h1>
            <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData" label-placement="top" label-align="left">
                <n-grid :x-gap="12" :y-gap="8" :cols="3">
                    <n-grid-item>
                        <h1 class="mb-25">
                            <span class="text-16 mr-24">{{ $t('Everyone_s_loan_flow_returning_configuration') }}</span>
                            <n-switch v-model:value="params.commissionSwitch" @update:value="switchChange(1)">
                                <template #checked>{{ $t('open') }}</template>
                                <template #unchecked>{{ $t('close') }}</template>
                            </n-switch>
                        </h1>
                        <n-form-item :label="$t('Renrendai_Flow_Rebate_Level_1')" :required="true" path="agentRebateLevel1">
                            <n-input-number v-model:value="params.agentRebateLevel1" :min="0" />
                        </n-form-item>
                        <n-form-item :label="$t('Renrendai_Flow_Rebate_Level_2')" :required="true" path="agentRebateLevel2">
                            <n-input-number v-model:value="params.agentRebateLevel2" :min="0" />
                        </n-form-item>
                        <n-form-item :label="$t('Renrendai_Flow_Rebate_Level_3')" :required="true" path="agentRebateLevel3">
                            <n-input-number v-model:value="params.agentRebateLevel3" :min="0" />
                        </n-form-item>
                    </n-grid-item>
                    <n-grid-item>
                        <h1 class="flex-y-center text-16 mb-25">
                            <span class="mr-24">{{ $t('Renren_s_loan_profit_and_loss_returning_commission_configuration') }}</span>
                            <n-switch v-model:value="params.profitCommissionSwitch" @update:value="switchChange(2)">
                                <template #checked>{{ $t('open') }}</template>
                                <template #unchecked>{{ $t('close') }}</template>
                            </n-switch>
                        </h1>
                        <n-form-item :label="$t('Renrendai_profit_and_loss_rebate_level_1')" :required="true" path="agentProfitRebateLevel1">
                            <n-input-number v-model:value="params.agentProfitRebateLevel1" :min="0" />
                        </n-form-item>
                        <n-form-item :label="$t('Renrendai_profit_and_loss_rebate_level_2')" :required="true" path="agentProfitRebateLevel2">
                            <n-input-number v-model:value="params.agentProfitRebateLevel2" :min="0" />
                        </n-form-item>
                        <n-form-item :label="$t('Renrendai_profit_and_loss_rebate_level_3')" :required="true" path="agentProfitRebateLevel3">
                            <n-input-number v-model:value="params.agentProfitRebateLevel3" :min="0" />
                        </n-form-item>
                    </n-grid-item>

                    <n-grid-item>
                        <h1 class="flex-y-center text-16 mb-25">
                            <span class="mr-24">{{ $t('Renren_loan_recharge_rebate_configuration') }}</span>
                            <n-switch v-model:value="params.rechargeCommissionSwitch" @update:value="switchChange(3)">
                                <template #checked>{{ $t('open') }}</template>
                                <template #unchecked>{{ $t('close') }}</template>
                            </n-switch>
                        </h1>
                        <n-form-item :label="$t('Renrendai_recharge_rebate_level_1')" :required="true" path="agentRechargeRebateLevel1">
                            <n-input-number v-model:value="params.agentRechargeRebateLevel1" :min="0" />
                        </n-form-item>
                        <n-form-item :label="$t('Renrendai_recharge_rebate_level_2')" :required="true" path="agentRechargeRebateLevel2">
                            <n-input-number v-model:value="params.agentRechargeRebateLevel2" :min="0" />
                        </n-form-item>
                        <n-form-item :label="$t('Renrendai_recharge_rebate_level_3')" :required="true" path="agentRechargeRebateLevel3">
                            <n-input-number v-model:value="params.agentRechargeRebateLevel3" :min="0" />
                        </n-form-item>
                    </n-grid-item>
                </n-grid>
            </CustomForm>

            <n-space justify="center">
                <n-button type="success" @click="submit" :loading="loading" v-auth="'promotionConfig'">
                    <template #icon>
                        <TheIcon icon="ant-design:save-outlined" />
                    </template>
                    {{ $t('save') }}
                </n-button>
            </n-space>
        </n-space>
    </n-card>
</template>

<style lang="scss" scoped></style>
