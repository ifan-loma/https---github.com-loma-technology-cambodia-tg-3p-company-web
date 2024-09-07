<!--
 * @Description: 
 * @Author: hydra
 * @Date: 2024-07-22 14:07:31
 * @LastEditors: your name
 * @LastEditTime: 2024-07-27 17:24:56
 * @FilePath: \kk-company-web-vue\src\views\merchantConfig\formulaConfig\index.vue
-->
<script lang="tsx" setup>
    import { addCalculationFormulaTable, getCalculationFormulaTableMapper } from '@/api';
    import { useLangStore } from '@/store';
    import { cloneDeep } from 'lodash-es';
    import { NSpace } from 'naive-ui';
    import { useLoading } from '~/src/hooks';
    import { formulaList } from './components';

    const { t } = useI18n();
    const { loading, setLoading } = useLoading();
    const { loading: saveLoading, setLoading: setSaveLoading } = useLoading();
    const OPERATOR = {
        add: '+',
        subtract: '-',
        multiply: '*',
        divide: '/',
    };
    const calculationFormula = ref<Request_API.FormulaRes>({
        calculationMethodList: [],
        calculationTypeList: [],
        validAmountOptionsList: [],
        formulaFieldMappingVo: [],
        washbackCalculationOptionsList: [],
        vipLevelTurnoverAmountCalculationOptionsList: [],
        renrendaiRebateCalculationOptionsList: [],
        agentRebateAmountCalculationOptionsList: [],
        vipActivityTurnoverCalculationOptionsList: [],
        platformProfitLossSettlementOptionsList: [],
        grossProfitSummary2CalculationOptionsList: [],
        platformRebateAmountCalculationOptionsList: [],
    });

    const sideMenu = ref<{ label: string; value: string; countType?: string }[]>([
        {
            label: t('rebate_amount_calculation'),
            value: 'washbackCalculationOptionsList',
            countType: 'rebateAmountCalculation',
        },
        {
            label: t('vip_level_flow'),
            value: 'vipLevelTurnoverAmountCalculationOptionsList',
            countType: 'vipLevelCalculation',
        },
        {
            label: t('rebate_amount_calculation_'),
            value: 'washAmountCalculationOptionsList',
            countType: 'washAmountCalculation',
        },
        {
            label: t('renren_loan'),
            value: 'renrendaiRebateCalculationOptionsList',
            countType: 'lendingRebateCalculation',
        },
        {
            label: t('agent_rebate'),
            value: 'agentRebateAmountCalculationOptionsList',
            countType: 'agentRebateCalculation',
        },
        {
            label: t('vip_activity'),
            value: 'vipActivityTurnoverCalculationOptionsList',
            countType: 'vipActivityTurnoverCalculation',
        },
        {
            label: t('platform_profit'),
            value: 'platformProfitLossSettlementOptionsList',
            countType: 'platformProfitLossCalculation',
        },
        {
            label: t('gross_profit'),
            value: 'grossProfitSummary2CalculationOptionsList',
            countType: 'grossProfit2Calculation',
        },
        {
            label: t('platform_rebate'),
            value: 'platformRebateAmountCalculationOptionsList',
            countType: 'platformRebateCalculation',
        },
    ]);

    const activeMenu = ref<string>('washbackCalculationOptionsList');

    const NEW = {
        countCode: undefined,
        countMethod: '',
        countType: '',
        merchantId: 0,
        calculationOrder: '',
    };

    const currentFormula = ref<Request_API.Formula[]>([]);

    const _getCalculationFormulaTableMapper = async () => {
        try {
            setLoading(true);
            const { datas } = await getCalculationFormulaTableMapper({ params: null });
            calculationFormula.value = datas;
        } finally {
            setLoading(false);
        }
    };

    const langStore = useLangStore();

    const onQuery = async value => {
        activeMenu.value = value;
        currentFormula.value = cloneDeep(calculationFormula.value[value]);
    };

    const addNew = () => {
        currentFormula.value = cloneDeep(currentFormula.value.concat([{ ...NEW }]));
    };

    const removeFormula = (index: number) => {
        currentFormula.value = cloneDeep(currentFormula.value.filter((_, idx) => index !== idx));
    };

    const resetFormula = () => {
        currentFormula.value = cloneDeep(calculationFormula.value[activeMenu.value]);
    };

    const saveFormula = async () => {
        try {
            setSaveLoading(true);
            const isValid = currentFormula.value.find((formula, index) => {
                if (!formula.countCode || (!formula.countMethod && index < currentFormula.value.length - 1)) {
                    return true;
                }
            });
            if (isValid) {
                window.$message?.error(t('please_confirm_to'), { duration: 3000 });
                return;
            }

            const params = cloneDeep(
                currentFormula.value.map((item, index) => ({
                    ...item,
                    merchantId: 0,
                    calculationOrder: `${index + 1}`,
                    countType: sideMenu.value.find(item => item.value === activeMenu.value)?.countType,
                })),
            );
            await addCalculationFormulaTable({ params });
            calculationFormula.value[activeMenu.value] = params;
            window.$message?.success(t('operation_successful'), { duration: 1000 });
            return;
        } finally {
            setSaveLoading(false);
        }
    };

    watch(
        () => calculationFormula.value[activeMenu.value],
        val => (currentFormula.value = cloneDeep(val || [])),
        { immediate: true, deep: true },
    );

    onMounted(() => {
        _getCalculationFormulaTableMapper();
        currentFormula.value = cloneDeep(calculationFormula.value[activeMenu.value]);
    });
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-10 flex-col">
        <n-layout has-sider>
            <n-layout-sider
                :collapsed-width="0"
                :width="300"
                show-trigger="arrow-circle"
                content-style="padding-right: 15px;"
                :native-scrollbar="false"
                bordered>
                <formulaList :sideMenu="sideMenu" :language="langStore.language" @onQuery="onQuery" :activeMenu="activeMenu" />
            </n-layout-sider>
            <n-layout-content>
                <div class="cus-scroll-y wh-full pl-15 flex-col gap-20 relative">
                    <n-space>
                        <n-button type="info" @click="addNew" class="w-80" v-auth="'merchantConfig:formulaConfig:add'">
                            <template #icon>
                                <TheIcon icon="ant-design:plus-circle-outlined" />
                            </template>
                            {{ $t('add_new') }}
                        </n-button>
                        <n-button type="success" @click="saveFormula" :loading="saveLoading" v-auth="'merchantConfig:formulaConfig:confirm'">
                            <template #icon>
                                <TheIcon icon="ant-design:check-circle-outlined" />
                            </template>
                            {{ $t('confirm') }}
                        </n-button>
                        <n-button type="warning" @click="resetFormula" v-auth="'merchantConfig:formulaConfig:cancel'">
                            <template #icon>
                                <TheIcon icon="ant-design:reload-outlined" />
                            </template>
                            {{ $t('reset') }}
                        </n-button>
                    </n-space>
                    <template v-if="loading">
                        <div class="flex-1 f-c-c"><n-spin size="small" /></div>
                    </template>
                    <template v-else>
                        <div class="flex flex-col gap-20 b-b-s p-20 rounded-20">
                            <h1 class="text-16">{{ t('calculation_formula') }}</h1>
                            <div v-if="currentFormula.length > 0" class="flex gap-10 items-start flex-wrap">
                                <div v-for="(formula, index) in currentFormula" class="flex gap-10">
                                    <div class="flex justify-start items-center">
                                        {{ calculationFormula.calculationTypeList.find(item => item.countCode === formula.countCode)?.countName }}
                                    </div>
                                    <div class="flex justify-start items-center" v-show="index < currentFormula.length - 1">
                                        {{ OPERATOR[formula.countMethod as string] }}
                                    </div>
                                </div>
                            </div>
                            <div v-if="currentFormula.length === 0">{{ t('you_have_not') }}</div>
                        </div>
                        <div class="flex items-center gap-x-40 gap-y-20 flex-wrap p-20">
                            <n-space v-for="(item, index) in currentFormula">
                                <div class="flex items-center gap-10">
                                    <div class="h-full w-20 flex justify-start items-center">{{ index + 1 }}</div>
                                    <n-select
                                        class="w-150"
                                        v-model:value="item.countCode"
                                        :options="calculationFormula.calculationTypeList || []"
                                        :placeholder="t('please_select_calculation')"
                                        value-field="countCode"
                                        label-field="countName" />
                                    <n-select
                                        class="w-150"
                                        v-model:value="item.countMethod"
                                        :disabled="currentFormula.length === index + 1"
                                        :placeholder="t('please_select_operator')"
                                        :options="calculationFormula.calculationMethodList || []"
                                        value-field="countCode"
                                        label-field="countName" />
                                    <n-button
                                        class="ml-10"
                                        type="error"
                                        @click="() => removeFormula(index)"
                                        :disabled="currentFormula.length === 1"
                                        v-auth="'merchantConfig:formulaConfig:delete'">
                                        {{ t('delete') }}
                                    </n-button>
                                </div>
                            </n-space>
                        </div>
                    </template>
                </div>
            </n-layout-content>
        </n-layout>
    </CommonPage>
</template>

<style lang="scss" scoped></style>
~/src/api/apis/merchant/calculationFormula
