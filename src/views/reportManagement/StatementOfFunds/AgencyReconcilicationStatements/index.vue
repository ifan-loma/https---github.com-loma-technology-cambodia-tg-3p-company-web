<script lang="tsx" setup>
    import { postOperationLogs } from '@/api';
    import { useList, useLoading } from '@/hooks';
    import { getToday, getYesterday } from '@/utils';
    import { NButton, type DataTableColumns } from 'naive-ui';

    const { t } = useI18n();
    const { loading: todayLoading, setLoading: setTodayLoading } = useLoading();
    const { loading: yesterdayLoading, setLoading: setYesterdayLoading } = useLoading();

    const params = ref<Request_API.operationLogParams>({
        pageNum: 1,
        pageSize: 20,
        userId: '',
        operationStartDate: getToday().startDate,
        operationEndDate: getToday().endDate,
    });
    const dataType = ref('today');

    const timeList = ['美东时间查询', '北京时间查询'].map(v => ({
        label: v,
        value: v,
    }));
    const timeIndex = ref('美东时间查询');

    const {
        range,
        dataList,
        tableLoading,
        searchLoading,
        resetLoading,
        pagination,
        handleQuery,
        handleupdateRange,
        handleReset,
        getData,
        handleExporttable,
    } = useList<Request_API.operationLogParams, Request_API.operationLogResult>({
        params,
        queryMethod: postOperationLogs,
        rangeOptions: ['operationStartDate', 'operationEndDate'],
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
            title: t('代理账号'),
            key: 'agentAccount',
            align: 'left',
        },
        {
            title: t('投注笔数'),
            key: 'numberOfBets',
            align: 'center',
        },
        {
            title: t('投注额'),
            key: 'bettingAmount',
            align: 'center',
        },
        {
            title: t('有效投注额'),
            key: 'effectiveBettingAmount',
            align: 'center',
        },
        {
            title: t('用户输赢'),
            key: 'userWwinsAndLosses',
            align: 'center',
            render(row) {
                return Number(row.userWinsAndLosses) > 0 ? (
                    <NButton type="success" text>
                        {row.userWinsAndLosses}
                    </NButton>
                ) : (
                    <NButton type="error" text>
                        {row.userWinsAndLosses}
                    </NButton>
                );
            },
        },
        {
            title: t('洗码金额'),
            key: 'amountOfWashingCode',
            align: 'center',
        },
        {
            title: t('红利'),
            key: 'bonuses',
            align: 'center',
        },
        {
            title: t('会员利润'),
            key: 'membershipProfit',
            align: 'center',
            render(row) {
                return Number(row.membershipProfit) > 0 ? (
                    <NButton type="success" text>
                        {row.userWinsAndLosses}
                    </NButton>
                ) : (
                    <NButton type="error" text>
                        {row.userWinsAndLosses}
                    </NButton>
                );
            },
        },
    ];

    const tableData: RowData[] = [
        {
            agentAccount: '2060000',
            numberOfBets: '1000',
            bettingAmount: '1000',
            effectiveBettingAmount: '100.00',
            userWinsAndLosses: '100.00',
            amountOfWashingCode: '100.00',
            bonuses: '100.00',
            membershipProfit: '100.00',
            children: [
                {
                    agentAccount: '08akioni',
                    numberOfBets: '08',
                    bettingAmount: '1000',
                    effectiveBettingAmount: '100.00',
                    userWinsAndLosses: '100.00',
                    amountOfWashingCode: '100.00',
                    bonuses: '100.00',
                    membershipProfit: '100.00',
                },
            ],
        },
        {
            agentAccount: '11akioni',
            numberOfBets: '11',
            bettingAmount: '1000',
            effectiveBettingAmount: '100.00',
            userWinsAndLosses: '-200.00',
            amountOfWashingCode: '100.00',
            bonuses: '100.00',
            membershipProfit: '-200.00',
        },
    ];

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
        params.value.operationStartDate = getToday().startDate;
        params.value.operationEndDate = getToday().endDate;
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
        params.value.operationStartDate = getYesterday().startDate;
        params.value.operationEndDate = getYesterday().endDate;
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
        handleReset;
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
            <n-form-item :label="$t('代理账号')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.userId" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false">
                <n-select v-model:value="timeIndex" :options="timeList" class="w-160" />
                <n-date-picker
                    v-model:value="range"
                    type="daterange"
                    :start-placeholder="$t('开始日期')"
                    :end-placeholder="$t('结束日期')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <n-button type="info" :secondary="dataType !== 'today'" @click="getDataList('today')" :loading="todayLoading">
                <template #icon>
                    <TheIcon icon="ant-design:contacts-outlined" :size="16" />
                </template>
                {{ $t('今日') }}
            </n-button>
            <n-button type="info" :secondary="dataType !== 'yesterday'" @click="getDataList('yesterday')" :loading="yesterdayLoading">
                <template #icon>
                    <TheIcon icon="ant-design:contacts-outlined" :size="16" />
                </template>
                {{ $t('昨日') }}
            </n-button>
            <n-button type="primary" @click="handleQuery" :loading="searchLoading">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('查询') }}
            </n-button>
            <n-button @click="_handleReset" type="warning" :loading="resetLoading">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('重置') }}
            </n-button>
            <n-button type="default" @click="handleExporttable('场馆.xlsx')">
                <template #icon>
                    <TheIcon icon="ant-design:export-outlined" :size="16" />
                </template>
                {{ $t('导出') }}
            </n-button>
        </n-space>
        <CustomdataTable
            :row-key="(row:RowData) => row.agentAccount"
            fixedWidth
            :pagination="pagination"
            :single-line="false"
            :loading="tableLoading"
            :columns="columns"
            :data="tableData"
            :remote="true" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
