<script lang="ts" setup>
    import { agentConfigSave, queryAgentConfig } from '@/api';
    import { useCustomForm, useLoading, useParams } from '@/hooks';

    const { loading, setLoading } = useLoading();
    interface Props {
        label: string;
        curItemdetail: any;
    }

    const PARAMS = {
        id: undefined,
        merchantId: null,
        configType: 0, //配置类型 1-所有层级共用配置，0-无限层级不同配置
        commissionSwitch: true, //人人贷流水返佣开关
        rechargeCommissionSwitch: true, //	人人贷充值返佣开关
        profitCommissionSwitch: true, //人人贷盈亏返佣开关

        commissionSwitchValue: [], //流水返佣配置值
        rechargeCommissionSwitchValue: [], //充值返佣配置
        profitCommissionSwitchValue: [], //盈亏返佣配置值

        turnoverRebate: null, //流水返佣配
        rechargeCommission: null, //充值返佣
        profitCommission: null, //盈亏返佣
    };
    const { t } = useI18n();
    const props = defineProps<Props>();

    const { formRef, submit } = useCustomForm();
    const { params } = useParams<any>(PARAMS, props);

    const postData = async () => {
        setLoading(true);
        try {
            await agentConfigSave({
                params: {
                    id: params.value.id,
                    merchantId: params.value.merchantId,
                    configType: params.value.configType,
                    commissionSwitch: params.value.commissionSwitch ? 1 : 0,
                    rechargeCommissionSwitch: params.value.rechargeCommissionSwitch ? 1 : 0,
                    profitCommissionSwitch: params.value.profitCommissionSwitch ? 1 : 0,
                    commissionSwitchValue:
                        params.value.configType.toString() === '0'
                            ? JSON.stringify(params.value.commissionSwitchValue)
                            : params.value.turnoverRebate.toString(),
                    rechargeCommissionSwitchValue:
                        params.value.configType.toString() === '0'
                            ? JSON.stringify(params.value.rechargeCommissionSwitchValue)
                            : params.value.rechargeCommission.toString(),
                    profitCommissionSwitchValue:
                        params.value.configType.toString() === '0'
                            ? JSON.stringify(params.value.profitCommissionSwitchValue)
                            : params.value.profitCommission.toString(),
                },
            });
            queryConfig();
            window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
        } finally {
            setLoading(false);
        }
    };
    const queryConfig = async () => {
        try {
            const res = await queryAgentConfig();
            params.value.merchantId = props.curItemdetail.merchantId;
            if (res.datas) {
                params.value.id = res.datas.id;
                params.value.configType = res.datas.configType;
                params.value.commissionSwitch = Boolean(res.datas.commissionSwitch);
                params.value.profitCommissionSwitch = Boolean(res.datas.profitCommissionSwitch);
                params.value.rechargeCommissionSwitch = Boolean(res.datas.rechargeCommissionSwitch);
                if (res.datas.configType.toString() === '0') {
                    params.value.commissionSwitchValue = JSON.parse(res.datas.commissionSwitchValue);
                    params.value.profitCommissionSwitchValue = JSON.parse(res.datas.profitCommissionSwitchValue);
                    params.value.rechargeCommissionSwitchValue = JSON.parse(res.datas.rechargeCommissionSwitchValue);
                } else {
                    params.value.turnoverRebate = Number(res.datas.commissionSwitchValue);
                    params.value.profitCommission = Number(res.datas.profitCommissionSwitchValue);
                    params.value.rechargeCommission = Number(res.datas.rechargeCommissionSwitchValue);
                }
            }
        } catch (err) {
            console.error(err);
        }
    };

    const typeChange = (val: any) => {
        params.value = {
            id: params.value.id,
            merchantId: params.value.merchantId,
            configType: val, //配置类型 1-所有层级共用配置，0-无限层级不同配置
            commissionSwitch: true, //人人贷流水返佣开关
            rechargeCommissionSwitch: true, //	人人贷充值返佣开关
            profitCommissionSwitch: true, //人人贷盈亏返佣开关

            commissionSwitchValue: [], //流水返佣配置值
            rechargeCommissionSwitchValue: [], //充值返佣配置
            profitCommissionSwitchValue: [], //盈亏返佣配置值

            turnoverRebate: null, //流水返佣配
            rechargeCommission: null, //充值返佣
            profitCommission: null, //盈亏返佣
        };
    };

    const removeItem = (index: number, type: number) => {
        if (type === 1) {
            params.value.commissionSwitchValue.splice(index, 1);
        } else if (type === 2) {
            params.value.profitCommissionSwitchValue.splice(index, 1);
        } else if (type === 3) {
            params.value.rechargeCommissionSwitchValue.splice(index, 1);
        }
    };

    const addItem = (index: number) => {
        if (index === 1) {
            params.value.commissionSwitchValue.push({ level: params.value.commissionSwitchValue.length + 1, value: null });
        } else if (index === 2) {
            params.value.profitCommissionSwitchValue.push({ level: params.value.profitCommissionSwitchValue.length + 1, value: null });
        } else if (index === 3) {
            params.value.rechargeCommissionSwitchValue.push({ level: params.value.rechargeCommissionSwitchValue.length + 1, value: null });
        }
    };

    const refreshLoading = ref(false);
    const refresh = async () => {
        refreshLoading.value = true;
        await queryConfig();
        refreshLoading.value = false;
    };

    watch(
        () => props.curItemdetail,
        n => {
            if (n) {
                queryConfig();
            }
        },
        {
            deep: true,
        },
    );
</script>

<template>
    <n-card class="flex-1 p-5">
        <n-space vertical size="large">
            <h1 class="flex-y-center text-20 mb-25">
                <TheIcon icon="ant-design:info-circle-outlined" :size="22" class="mr-6" />
                <span class="mr-24">{{ props.label }}</span>
            </h1>

            <CustomForm ref="formRef" :model="params" @handle="postData" label-placement="top" label-align="left">
                <div class="w-100% flex justify-between align-middle">
                    <n-form-item :label="$t('Configuration_Type')" :required="true" path="configType" label-placement="left">
                        <n-radio-group v-model:value="params.configType" @update:value="typeChange">
                            <n-radio-button :value="0" :label="$t('Unlimited levels_of_different_configuration')" />
                            <n-radio-button :value="1" :label="$t('Common_configuration_for_all_levels')" />
                        </n-radio-group>
                    </n-form-item>
                    <div>
                        <n-button type="info" circle ghost @click="refresh()" :loading="refreshLoading" size="small">
                            <template #icon>
                                <TheIcon icon="ep:refresh"></TheIcon>
                            </template>
                        </n-button>
                    </div>
                </div>

                <n-card>
                    <n-grid :x-gap="12" :y-gap="8" :cols="3">
                        <n-grid-item>
                            <h1 class="flex-y-center text-16 mb-25">
                                <n-ellipsis class="mr-24 max-w-200">
                                    {{ $t('Everyone_s_loan_flow_returning_configuration') }}
                                </n-ellipsis>
                                <n-switch v-model:value="params.commissionSwitch">
                                    <template #checked>{{ $t('open') }}</template>
                                    <template #unchecked>{{ $t('close') }}</template>
                                </n-switch>
                            </h1>
                            <div v-if="params.configType.toString() === '0'">
                                <n-form-item
                                    v-for="(item, index) in params.commissionSwitchValue"
                                    :key="index"
                                    :label="$t('Renrendai_transaction_rebate', { level: index + 1 })"
                                    :path="`commissionSwitchValue[${index}].value`"
                                    :rule="{
                                        required: true,
                                        type: 'number',
                                        message: $t('Renrendai_transaction_rebate', { level: index + 1 }),
                                        trigger: ['input', 'blur'],
                                    }">
                                    <n-input-number v-model:value="item.value" :min="0" />
                                    <n-button type="error" circle ghost @click="removeItem(index, 1)" size="small" class="ml-8">
                                        <template #default>
                                            <TheIcon icon="ep:delete"></TheIcon>
                                        </template>
                                    </n-button>
                                </n-form-item>
                                <n-button type="info" circle ghost @click="addItem(1)" size="small">
                                    <template #default>
                                        <TheIcon icon="ep:plus"></TheIcon>
                                    </template>
                                </n-button>
                            </div>
                            <div v-else>
                                <n-form-item :label="$t('Turnover Rebate')" :required="true" path="turnoverRebate">
                                    <n-input-number v-model:value="params.turnoverRebate" :min="0" />
                                </n-form-item>
                            </div>
                        </n-grid-item>

                        <n-grid-item>
                            <h1 class="flex-y-center text-16 mb-25">
                                <n-ellipsis class="mr-24 max-w-200">
                                    {{ $t('Renren_s_loan_profit_and_loss_returning_commission_configuration') }}
                                </n-ellipsis>

                                <n-switch v-model:value="params.profitCommissionSwitch">
                                    <template #checked>{{ $t('open') }}</template>
                                    <template #unchecked>{{ $t('close') }}</template>
                                </n-switch>
                            </h1>

                            <div v-if="params.configType.toString() === '0'">
                                <n-form-item
                                    v-for="(item, index) in params.profitCommissionSwitchValue"
                                    :key="index"
                                    :label="$t('Renrendai_profit_and_loss_rebate', { level: index + 1 })"
                                    :path="`profitCommissionSwitchValue[${index}].value`"
                                    :rule="{
                                        required: true,
                                        type: 'number',
                                        message: $t('Renrendai_profit_and_loss_rebate', { level: index + 1 }),
                                        trigger: ['input', 'blur'],
                                    }">
                                    <n-input-number v-model:value="item.value" :min="0" />
                                    <n-button type="error" circle ghost @click="removeItem(index, 2)" size="small" class="ml-8">
                                        <template #default>
                                            <TheIcon icon="ep:delete"></TheIcon>
                                        </template>
                                    </n-button>
                                </n-form-item>
                                <n-button type="info" circle ghost @click="addItem(2)" size="small">
                                    <template #default>
                                        <TheIcon icon="ep:plus"></TheIcon>
                                    </template>
                                </n-button>
                            </div>
                            <div v-else>
                                <n-form-item :label="$t('Profit_and_loss_rebate')" :required="true" path="profitCommission">
                                    <n-input-number v-model:value="params.profitCommission" :min="0" />
                                </n-form-item>
                            </div>
                        </n-grid-item>

                        <n-grid-item>
                            <h1 class="flex-y-center text-16 mb-25">
                                <n-ellipsis class="mr-24 max-w-200">{{ $t('Renren_loan_recharge_rebate_configuration') }}</n-ellipsis>
                                <n-switch v-model:value="params.rechargeCommissionSwitch">
                                    <template #checked>{{ $t('open') }}</template>
                                    <template #unchecked>{{ $t('close') }}</template>
                                </n-switch>
                            </h1>
                            <div v-if="params.configType.toString() === '0'">
                                <n-form-item
                                    v-for="(item, index) in params.rechargeCommissionSwitchValue"
                                    :key="index"
                                    :label="$t('Renrendai_recharge_rebate', { level: index + 1 })"
                                    :path="`rechargeCommissionSwitchValue[${index}].value`"
                                    :rule="{
                                        required: true,
                                        type: 'number',
                                        message: $t('Renrendai_recharge_rebate', { level: index + 1 }),
                                        trigger: ['input', 'blur'],
                                    }">
                                    <n-input-number v-model:value="item.value" :min="0" />
                                    <n-button type="error" circle ghost @click="removeItem(index, 3)" size="small" class="ml-8">
                                        <template #default>
                                            <TheIcon icon="ep:delete"></TheIcon>
                                        </template>
                                    </n-button>
                                </n-form-item>
                                <n-button type="info" circle ghost @click="addItem(3)" size="small">
                                    <template #default>
                                        <TheIcon icon="ep:plus"></TheIcon>
                                    </template>
                                </n-button>
                            </div>

                            <div v-else>
                                <n-form-item :label="$t('Recharge_Rebate')" :required="true" path="rechargeCommission">
                                    <n-input-number v-model:value="params.rechargeCommission" :min="0" />
                                </n-form-item>
                            </div>
                        </n-grid-item>
                    </n-grid>
                    <n-space justify="center" class="mt-25">
                        <n-button type="success" @click="submit" :loading="loading" v-auth="'promotionConfig'">
                            <template #icon>
                                <TheIcon icon="ant-design:save-outlined" />
                            </template>
                            {{ $t('save') }}
                        </n-button>
                    </n-space>
                </n-card>
            </CustomForm>
        </n-space>
    </n-card>
</template>
