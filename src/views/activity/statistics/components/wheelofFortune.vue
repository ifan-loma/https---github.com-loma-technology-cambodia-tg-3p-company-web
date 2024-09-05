<script lang="tsx" setup>
    import { postWheelofFortuneActiveStatistics } from '@/api';
    import { useList, useLoading } from '@/hooks';
    import { getLastMonth, getLastWeek, getMonth, getToday, getWeek, getYesterday } from '@/utils';
    import { DataTableColumns, NButton, NSpace } from 'naive-ui';

    const { t } = useI18n();

    const { loading: todayLoading, setLoading: setTodayLoading } = useLoading();
    const { loading: yesterdayLoading, setLoading: setYesterdayLoading } = useLoading();
    const { loading: monthLoading, setLoading: setMonthLoading } = useLoading();
    const { loading: lastMonthLoading, setLoading: setLastMonthLoading } = useLoading();
    const { loading: weekLoading, setLoading: setWeekLoading } = useLoading();
    const { loading: lastWeekLoading, setLoading: setLastWeekLoading } = useLoading();

    const params = ref<Request_API.activityStatsParams>({
        pageNum: 1,
        pageSize: 20,
        startDate: '',
        endDate: '',
        activeType: 4,
    });
    const dataType = ref('');

    const { range, tableLoading, searchLoading, resetLoading, pagination, handleQuery, handleupdateRange, handleReset, getData, dataList } = useList<
        Request_API.activityStatsParams,
        Request_API.WheelofFortuneStatsRes
    >({
        params,
        queryMethod: postWheelofFortuneActiveStatistics,
        rangeOptions: ['startDate', 'endDate'],
    });

    const columns: DataTableColumns<Request_API.WheelofFortuneStatsRes> = [
        {
            title: t('date'),
            key: 'date',
            align: 'center',
            width: 100,
        },
        {
            title: t('number_of_lottery'),
            key: 'lotteryPeopleNum',
            align: 'center',
            width: 150,
            render(row) {
                return row.lotteryPeopleNum + '/' + row.lotteryNum;
            },
        },
        {
            title: t('number_of_free'),
            key: 'freeRotorPeopleNum',
            align: 'center',
            width: 150,
            render(row) {
                return row.freeRotorPeopleNum + '/' + row.freeRotorNum;
            },
        },
        {
            title: t('number_of_super'),
            key: 'operated',
            align: 'center',
            width: 150,
            render(row) {
                return row.supperRotorPeopleNum + '/' + row.supperRotorNum;
            },
        },
        {
            title: t('amount_of_free'),
            key: 'freeRotorAwardAmount',
            align: 'center',
            width: 150,
        },
        {
            title: t('amount_spent'),
            key: 'superRotorSpendAmount',
            align: 'center',
            width: 150,
        },
        {
            title: t('amount_of_super'),
            key: 'superRotorAwardAmount',
            align: 'center',
            width: 150,
        },
        {
            title: t('free_transfer'),
            key: 'freeVipAmount',
            align: 'center',
            width: 150,
        },
        {
            title: t('super_transfer'),
            key: 'superVipAmount',
            align: 'center',
            width: 150,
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
            case 'week':
                getWeekDate();
                break;
            case 'lastWeek':
                getLastWeekDate();
                break;
            case 'month':
                getMonthDate();
                break;
            case 'lastMonth':
                getLastMonthDate();
                break;
        }
    };

    const getTodayDate = async () => {
        params.value.startDate = getToday().curdate;
        params.value.endDate = getToday().curdate;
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
        params.value.startDate = getYesterday().curdate;
        params.value.endDate = getYesterday().curdate;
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

    const getWeekDate = async () => {
        params.value.startDate = getWeek().curWeekDate;
        params.value.endDate = getWeek().curdate;
        range.value = [];
        range.value[0] = getWeek().startTime;
        range.value[1] = getWeek().endTime;
        setWeekLoading(true);
        try {
            await getData();
            dataType.value = 'week';
        } finally {
            setWeekLoading(false);
        }
    };

    const getLastWeekDate = async () => {
        params.value.startDate = getLastWeek().startDateWithoutTime;
        params.value.endDate = getLastWeek().endDateWithoutTime;
        range.value = [];
        range.value[0] = getLastWeek().startTime;
        range.value[1] = getLastWeek().endTime;
        setLastWeekLoading(true);
        try {
            await getData();
            dataType.value = 'lastWeek';
        } finally {
            setLastWeekLoading(false);
        }
    };

    const getMonthDate = async () => {
        params.value.startDate = getMonth().curMonthDate;
        params.value.endDate = getMonth().curdate;
        range.value = [];
        range.value[0] = getMonth().startTime;
        range.value[1] = getMonth().endTime;
        setMonthLoading(true);
        try {
            await getData();
            dataType.value = 'month';
        } finally {
            setMonthLoading(false);
        }
    };

    const getLastMonthDate = async () => {
        params.value.startDate = getLastMonth().startDateWithoutTime;
        params.value.endDate = getLastMonth().endDateWithoutTime;
        range.value = [];
        range.value[0] = getLastMonth().startTime;
        range.value[1] = getLastMonth().endTime;
        setLastMonthLoading(true);
        try {
            await getData();
            dataType.value = 'lastMonth';
        } finally {
            setLastMonthLoading(false);
        }
    };

    const _handleReset = () => {
        handleReset();
        initRange();
        dataType.value = '';
    };

    const initRange = () => {
        range.value = null;
    };
</script>

<template>
    <n-space inline class="my-10">
        <n-form-item :label="$t('statistical_period')" label-placement="left" :show-feedback="false">
            <n-date-picker
                v-model:value="range"
                type="daterange"
                :start-placeholder="$t('start_date')"
                :end-placeholder="$t('end_date')"
                @update:formatted-value="handleupdateRange" />
        </n-form-item>

        <n-button type="primary" @click="handleQuery" :loading="searchLoading">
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
        <n-button type="info" :secondary="dataType !== 'week'" @click="getDataList('week')" :loading="weekLoading">
            <template #icon>
                <TheIcon icon="ant-design:contacts-outlined" :size="16" />
            </template>
            {{ $t('this_week') }}
        </n-button>
        <n-button type="info" :secondary="dataType !== 'lastWeek'" @click="getDataList('lastWeek')" :loading="lastWeekLoading">
            <template #icon>
                <TheIcon icon="ant-design:contacts-outlined" :size="16" />
            </template>
            {{ $t('last_week') }}
        </n-button>
        <n-button type="info" :secondary="dataType !== 'month'" @click="getDataList('month')" :loading="monthLoading">
            <template #icon>
                <TheIcon icon="ant-design:contacts-outlined" :size="16" />
            </template>
            {{ $t('this_month') }}
        </n-button>
        <n-button type="info" :secondary="dataType !== 'lastMonth'" @click="getDataList('lastMonth')" :loading="lastMonthLoading">
            <template #icon>
                <TheIcon icon="ant-design:contacts-outlined" :size="16" />
            </template>
            {{ $t('last_month') }}
        </n-button>
    </n-space>
    <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" :flex-height="undefined" />
</template>

<style lang="scss" scoped></style>
