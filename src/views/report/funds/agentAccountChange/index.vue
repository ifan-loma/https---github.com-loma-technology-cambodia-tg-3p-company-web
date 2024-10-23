<script lang="tsx" setup>
    import { exportProxyReconciliationExport, postProxyReconciliationPage } from '@/api';
    import { useList } from '@/hooks';
    import { getToday } from '@/utils';
    import { NButton, type DataTableColumns } from 'naive-ui';
    import { TheIcon } from '~/src/components/custom';

    const { t } = useI18n();

    const params = ref({
        pageNum: 1,
        pageSize: 20,
        agentId: 0,
        agentAccount: '',
        dateType: 0,
        betDateStart: getToday().startDate,
        betDateEnd: getToday().endDate,
    });

    const timeList = [t('eastern_query'), t('beijing_time')].map(v => ({
        label: v,
        value: v,
    }));
    const timeIndex = ref(t('eastern_query'));

    const {
        range,
        dataList,
        tableLoading,
        searchLoading,
        resetLoading,
        pagination,
        total,
        subtotal,
        exportLoading,
        handleQuery,
        handleupdateRange,
        handleReset,
        getData,
        handleExporttable,
    } = useList({
        params,
        queryMethod: postProxyReconciliationPage,
        rangeOptions: ['betDateStart', 'betDateEnd'],
        totalKey: 'proxyReconciliationAnyVo',
        subtotalKey: 'proxyReconciliationSummaryVo',
        exportMethod: exportProxyReconciliationExport,
    });

    const columns: DataTableColumns = [
        {
            title: t('agent_account'),
            key: 'agentAccount',
            align: 'center',
        },
        {
            title: t('number_of_bets'),
            key: 'betCount',
            align: 'center',
        },
        {
            title: t('bet_amount_'),
            key: 'betAmount',
            align: 'center',
        },
        {
            title: t('valid_bet_amount'),
            key: 'betEffectiveAmount',
            align: 'center',
        },
        {
            title: t('user_wins'),
            key: 'userWinLossAmount',
            align: 'center',
            render(row: any) {
                return (
                    <NButton type={Number(row.userWinLossAmount) > 0 ? 'success' : 'error'} text>
                        {{
                            default: () => row.userWinLossAmount,
                            icon: () => (
                                <TheIcon
                                    icon={
                                        row.userWinLossAmount > 0
                                            ? 'ant-design:arrow-up-outlined'
                                            : row.userWinLossAmount < 0
                                            ? 'ant-design:arrow-down-outlined'
                                            : ''
                                    }
                                />
                            ),
                        }}
                    </NButton>
                );
            },
        },
        {
            title: t('washing_amount'),
            key: 'washAmount',
            align: 'center',
        },
        {
            title: t('event'),
            key: 'bonusAmount',
            align: 'center',
        },
        {
            title: t('member_profit'),
            key: 'profitAmount',
            align: 'center',
            render(row: any) {
                return (
                    <NButton type={Number(row.profitAmount) > 0 ? 'success' : 'error'} text>
                        {{
                            default: () => row.profitAmount,
                            icon: () => (
                                <TheIcon
                                    icon={
                                        row.profitAmount > 0
                                            ? 'ant-design:arrow-up-outlined'
                                            : row.profitAmount < 0
                                            ? 'ant-design:arrow-down-outlined'
                                            : ''
                                    }
                                />
                            ),
                        }}
                    </NButton>
                );
            },
        },
    ];

    const summary = () => {
        return [
            {
                agentAccount: { value: [h('span', t('subtotal'))] },
                betCount: { value: h('span', subtotal.value.betCount) },
                betAmount: { value: h('span', subtotal.value.betAmount) },
                betEffectiveAmount: { value: h('span', subtotal.value.betEffectiveAmount) },
                userWinLossAmount: {
                    value: h(
                        'span',
                        {
                            style: {
                                color:
                                    Number(subtotal.value.userWinLossAmount) > 0
                                        ? 'green'
                                        : Number(subtotal.value.userWinLossAmount) < 0
                                        ? 'red'
                                        : '',
                                fontWeight: 'bold',
                            },
                        },
                        subtotal.value.userWinLossAmount,
                    ),
                },
                washAmount: { value: h('span', subtotal.value.washAmount) },
                bonusAmount: { value: h('span', subtotal.value.bonusAmount) },
                profitAmount: {
                    value: h(
                        'span',
                        {
                            style: {
                                color: Number(subtotal.value.profitAmount) > 0 ? 'green' : Number(subtotal.value.profitAmount) < 0 ? 'red' : '',
                                fontWeight: 'bold',
                            },
                        },
                        subtotal.value.profitAmount,
                    ),
                },
            },
            {
                agentAccount: { value: [h('span', t('total_'))] },
                betCount: { value: h('span', total.value.betCount) },
                betAmount: { value: h('span', total.value.betAmount) },
                betEffectiveAmount: { value: h('span', total.value.betEffectiveAmount) },
                userWinLossAmount: {
                    value: h(
                        'span',
                        {
                            style: {
                                color: Number(total.value.userWinLossAmount) > 0 ? 'green' : Number(total.value.userWinLossAmount) < 0 ? 'red' : '',
                                fontWeight: 'bold',
                            },
                        },
                        total.value.userWinLossAmount,
                    ),
                },
                washAmount: { value: h('span', total.value.washAmount) },
                bonusAmount: { value: h('span', total.value.bonusAmount) },
                profitAmount: {
                    value: h(
                        'span',
                        {
                            style: {
                                color: Number(total.value.profitAmount) > 0 ? 'green' : Number(total.value.profitAmount) < 0 ? 'red' : '',
                                fontWeight: 'bold',
                            },
                        },
                        total.value.profitAmount,
                    ),
                },
            },
        ];
    };

    //重置恢复初始化
    const _handleReset = () => {
        handleReset();
        range.value = [getToday().startTime, getToday().endTime];
        params.value.betDateStart = getToday().startDate;
        params.value.betDateEnd = getToday().endDate;
        dateType.value = 1;
    };

    //更修日期查询
    const dateType = ref(1);
    const setDataTime = (timeData: any, timestampData: any, type: number) => {
        dateType.value = type;
        params.value.betDateStart = timeData[0];
        params.value.betDateEnd = timeData[1];
        range.value = [];
        range.value[0] = timestampData[0];
        range.value[1] = timestampData[1];
        getData();
    };

    const _handleupdateRange = (val: any) => {
        dateType.value = 0;
        handleupdateRange(val);
    };

    //初始化默认今日
    onMounted(() => {
        range.value = [getToday().startTime, getToday().endTime];
    });
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-10 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('agent_account')" label-placement="left" :show-feedback="false">
                <CustomInput v-model:value="params.agentAccount" :placeholder="$t('agent_account')" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false">
                <n-select v-model:value="timeIndex" :options="timeList" class="w-160" />
                <n-date-picker
                    v-model:value="range"
                    type="datetimerange"
                    :default-time="['00:00:00', '23:59:59']"
                    :start-placeholder="$t('start_date')"
                    :end-placeholder="$t('end_date')"
                    @update:formatted-value="_handleupdateRange" />
            </n-form-item>
            <n-button type="success" @click="handleQuery" :loading="searchLoading">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('query') }}
            </n-button>
            <n-button @click="_handleReset" type="warning" :loading="resetLoading">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('reset') }}
            </n-button>
        </n-space>
        <n-space justify="space-between" class="mb-2">
            <CustomDate @setDataTime="setDataTime" :dataType="dateType" />
            <n-button-group>
                <n-button type="primary" :loading="exportLoading" @click="handleExporttable($t('agent_reconciliation'))">
                    <template #icon>
                        <TheIcon icon="ant-design:export-outlined" :size="16" />
                    </template>
                    {{ $t('export') }}
                </n-button>
            </n-button-group>
        </n-space>
        <CustomdataTable
            :summary="summary"
            :row-key="(row:any) => row.agentAccount"
            :pagination="pagination"
            :loading="tableLoading"
            :columns="columns"
            summary-placement="bottom"
            :data="dataList" />
    </CommonPage>
</template>
