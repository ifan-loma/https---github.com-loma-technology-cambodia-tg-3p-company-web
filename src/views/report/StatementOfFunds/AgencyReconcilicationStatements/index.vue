<script lang="tsx" setup>
    import { postProxyReconciliationPage, exportProxyReconciliationExport } from '@/api';
    import { useList, useLoading } from '@/hooks';
    import { getToday, getYesterday } from '@/utils';
    import { NButton, type DataTableColumns } from 'naive-ui';

    const { t } = useI18n();
    const { loading: todayLoading, setLoading: setTodayLoading } = useLoading();
    const { loading: yesterdayLoading, setLoading: setYesterdayLoading } = useLoading();

    const params = ref<any>({
        pageNum: 1,
        pageSize: 20,
        agentId: 0,
        agentAccount: '',
        dateType: 0,
        betDateStart: '',
        betDateEnd: '',
    });
    const dataType = ref('today');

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
        handleQuery,
        handleupdateRange,
        handleReset,
        getData,
        handleExporttable,
    } = useList<Request_API.operationLogParams, Request_API.operationLogResult>({
        params,
        queryMethod: postProxyReconciliationPage,
        rangeOptions: ['betDateStart', 'betDateEnd'],
        totalKey: 'proxyReconciliationSummaryVo',
        exportMethod: exportProxyReconciliationExport,
    });

    type RowData = {
        agentAccount: string;
        numberOfBets: string;
        bettingAmount: string;
        effectiveBettingAmount: string;
        userWinsAndLosses: string;
        amountOfWashingCode: string;
        bonuses: string;
        membershipProfit: string;
        children?: RowData[];
    };

    const columns: DataTableColumns<RowData> = [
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
            render(row) {
                return (
                    <NButton type={Number(row.userWinsAndLosses) > 0 ? 'success' : 'error'} text>
                        {row.userWinsAndLosses}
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
            title: t('bonus_'),
            key: 'bonusAmount',
            align: 'center',
        },
        {
            title: t('member_profit'),
            key: 'profitAmount',
            align: 'center',
            render(row) {
                return (
                    <NButton type={Number(row.userWinsAndLosses) > 0 ? 'success' : 'error'} text>
                        {row.userWinsAndLosses}
                    </NButton>
                );
            },
        },
    ];

    const summary = () => {
        return [
            {
                agentAccount: { value: [h('span', t('total_'))] },
                betCount: { value: h('span', total.value.betCount) },
                betAmount: { value: h('span', total.value.betAmount) },
                betEffectiveAmount: { value: h('span', total.value.betEffectiveAmount) },
                userWinLossAmount: { value: h('span', total.value.userWinLossAmount) },
                washAmount: { value: h('span', total.value.washAmount) },
                bonusAmount: { value: h('span', total.value.bonusAmount) },
                profitAmount: { value: h('span', total.value.profitAmount) },
            },
        ];
    };

    const getDataList = (type: string) => {
        switch (type) {
            case 'today':
                getTodayDate();
                break;
            case 'yesterday':
                getYesterdayDate();
                break;
        }
    };

    const getTodayDate = async () => {
        params.value.betDateStart = getToday().startDate;
        params.value.betDateEnd = getToday().endDate;
        range.value = [];
        range.value[0] = getToday().startTime;
        range.value[1] = getToday().endTime;
        setTodayLoading(true);
        try {
            await getData();
            dataType.value = 'today';
        } finally {
            setTodayLoading(false);
        }
    };

    const getYesterdayDate = async () => {
        params.value.betDateStart = getYesterday().startDate;
        params.value.betDateEnd = getYesterday().endDate;
        range.value = [];
        range.value[0] = getYesterday().startTime;
        range.value[1] = getYesterday().endTime;
        setYesterdayLoading(true);
        try {
            await getData();
            dataType.value = 'yesterday';
        } finally {
            setYesterdayLoading(false);
        }
    };

    const _handleReset = () => {
        handleReset();
        initRange();
        dataType.value = 'today';
    };

    const initRange = () => {
        range.value = [getToday().startTime, getToday().endTime];
    };

    initRange();
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('agent_account')" label-placement="left" :show-feedback="false">
                <CustomInput v-model:value="params.agentId" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false">
                <n-select v-model:value="timeIndex" :options="timeList" class="w-160" />
                <n-date-picker
                    v-model:value="range"
                    type="daterange"
                    :start-placeholder="$t('start_date')"
                    :end-placeholder="$t('end_date')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <n-button type="info" :secondary="dataType !== 'today'" @click="getDataList('today')" :loading="todayLoading">
                <template #icon>
                    <TheIcon icon="ant-design:contacts-outlined" :size="16" />
                </template>
                {{ $t('today') }}
            </n-button>
            <n-button type="info" :secondary="dataType !== 'yesterday'" @click="getDataList('yesterday')" :loading="yesterdayLoading">
                <template #icon>
                    <TheIcon icon="ant-design:contacts-outlined" :size="16" />
                </template>
                {{ $t('yesterday') }}
            </n-button>
            <n-button type="primary" @click="handleQuery" :loading="searchLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('query') }}
            </n-button>
            <n-button @click="_handleReset" type="warning" :loading="resetLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('reset') }}
            </n-button>
            <n-button type="default" @click="handleExporttable($t('agent_reconciliation'))" v-auth="'export'">
                <template #icon>
                    <TheIcon icon="ant-design:export-outlined" :size="16" />
                </template>
                {{ $t('export') }}
            </n-button>
        </n-space>
        <CustomdataTable
            :summary="summary"
            :row-key="(row:RowData) => row.agentAccount"
            :pagination="pagination"
            :loading="tableLoading"
            :columns="columns"
            :data="dataList" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
