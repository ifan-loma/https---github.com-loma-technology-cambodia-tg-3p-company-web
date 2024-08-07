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
            label: t('洗码返水金额计算'),
            value: 'washbackCalculationOptionsList',
            countType: 'rebateAmountCalculation',
        },
        {
            label: t('VIP等级流水和金额计算'),
            value: 'vipLevelTurnoverAmountCalculationOptionsList',
            countType: 'vipLevelCalculation',
        },
        {
            label: t('洗码金额计算'),
            value: 'washAmountCalculationOptionsList',
            countType: 'washAmountCalculation',
        },
        {
            label: t('人人贷返利计算'),
            value: 'renrendaiRebateCalculationOptionsList',
            countType: 'lendingRebateCalculation',
        },
        {
            label: t('代理返利金额计算'),
            value: 'agentRebateAmountCalculationOptionsList',
            countType: 'agentRebateCalculation',
        },
        {
            label: t('VIP活动流水计算'),
            value: 'vipActivityTurnoverCalculationOptionsList',
            countType: 'vipActivityTurnoverCalculation',
        },
        {
            label: t('平台盈亏结算计算'),
            value: 'platformProfitLossSettlementOptionsList',
            countType: 'platformProfitLossCalculation',
        },
        {
            label: t('总结算毛利2计算'),
            value: 'grossProfitSummary2CalculationOptionsList',
            countType: 'grossProfit2Calculation',
        },
        {
            label: t('平台返利金额计算'),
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
                window.$message?.error(t('请确认为每个公式选择好计算类型和计算类型'), { duration: 3000 });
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
            window.$message?.success(t('操作成功'), { duration: 1000 });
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
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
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
                            {{ $t('新增') }}
                        </n-button>
                        <n-button type="success" @click="saveFormula" :loading="saveLoading" v-auth="'merchantConfig:formulaConfig:confirm'">
                            <template #icon>
                                <TheIcon icon="ant-design:check-circle-outlined" />
                            </template>
                            {{ $t('确认') }}
                        </n-button>
                        <n-button type="warning" @click="resetFormula" v-auth="'merchantConfig:formulaConfig:cancel'">
                            <template #icon>
                                <TheIcon icon="ant-design:reload-outlined" />
                            </template>
                            {{ $t('重置') }}
                        </n-button>
                    </n-space>
                    <template v-if="loading">
                        <div class="flex-1 f-c-c"><n-spin size="small" /></div>
                    </template>
                    <template v-else>
                        <div class="flex flex-col gap-20 b-b-s p-20 rounded-20">
                            <h1 class="text-16">{{ t('计算公式') }}</h1>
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
                            <div v-if="currentFormula.length === 0">{{ t('您尚未添加计算公式, 请添加计算公式') }}</div>
                        </div>
                        <div class="flex items-center gap-x-40 gap-y-20 flex-wrap p-20">
                            <n-space v-for="(item, index) in currentFormula">
                                <div class="flex items-center gap-10">
                                    <div class="h-full w-20 flex justify-start items-center">{{ index + 1 }}</div>
                                    <n-select
                                        class="w-150"
                                        v-model:value="item.countCode"
                                        :options="calculationFormula.calculationTypeList || []"
                                        :placeholder="t('请选择计算类型')"
                                        value-field="countCode"
                                        label-field="countName" />
                                    <n-select
                                        class="w-150"
                                        v-model:value="item.countMethod"
                                        :disabled="currentFormula.length === index + 1"
                                        :placeholder="t('请选择操作符号')"
                                        :options="calculationFormula.calculationMethodList || []"
                                        value-field="countCode"
                                        label-field="countName" />
                                    <n-button
                                        class="ml-10"
                                        type="error"
                                        @click="() => removeFormula(index)"
                                        :disabled="currentFormula.length === 1"
                                        v-auth="'merchantConfig:formulaConfig:delete'">
                                        {{ t('删除') }}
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
