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
            title: t('日期'),
            key: 'date',
            align: 'center',
            width: 100,
        },
        {
            title: t('抽奖人数/次数'),
            key: 'lotteryPeopleNum',
            align: 'center',
            width: 150,
            render(row) {
                return row.lotteryPeopleNum + '/' + row.lotteryNum;
            },
        },
        {
            title: t('免费转人数/次数'),
            key: 'freeRotorPeopleNum',
            align: 'center',
            width: 150,
            render(row) {
                return row.freeRotorPeopleNum + '/' + row.freeRotorNum;
            },
        },
        {
            title: t('超级转人数/次数'),
            key: 'operated',
            align: 'center',
            width: 150,
            render(row) {
                return row.supperRotorPeopleNum + '/' + row.supperRotorNum;
            },
        },
        {
            title: t('免费转奖金金额'),
            key: 'freeRotorAwardAmount',
            align: 'center',
            width: 150,
        },
        {
            title: t('超级转会员花费金额'),
            key: 'superRotorSpendAmount',
            align: 'center',
            width: 150,
        },
        {
            title: t('超级转奖金金额'),
            key: 'superRotorAwardAmount',
            align: 'center',
            width: 150,
        },
        {
            title: t('免费转VIP流水'),
            key: 'freeVipAmount',
            align: 'center',
            width: 150,
        },
        {
            title: t('超级转VIP流水'),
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
    <n-space inline class="my-15">
        <n-form-item :label="$t('统计时段')" label-placement="left" :show-feedback="false">
            <n-date-picker
                v-model:value="range"
                type="daterange"
                :start-placeholder="$t('开始日期')"
                :end-placeholder="$t('结束日期')"
                @update:formatted-value="handleupdateRange" />
        </n-form-item>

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
        <n-button type="info" :secondary="dataType !== 'week'" @click="getDataList('week')" :loading="weekLoading">
            <template #icon>
                <TheIcon icon="ant-design:contacts-outlined" :size="16" />
            </template>
            {{ $t('本周') }}
        </n-button>
        <n-button type="info" :secondary="dataType !== 'lastWeek'" @click="getDataList('lastWeek')" :loading="lastWeekLoading">
            <template #icon>
                <TheIcon icon="ant-design:contacts-outlined" :size="16" />
            </template>
            {{ $t('上周') }}
        </n-button>
        <n-button type="info" :secondary="dataType !== 'month'" @click="getDataList('month')" :loading="monthLoading">
            <template #icon>
                <TheIcon icon="ant-design:contacts-outlined" :size="16" />
            </template>
            {{ $t('本月') }}
        </n-button>
        <n-button type="info" :secondary="dataType !== 'lastMonth'" @click="getDataList('lastMonth')" :loading="lastMonthLoading">
            <template #icon>
                <TheIcon icon="ant-design:contacts-outlined" :size="16" />
            </template>
            {{ $t('上月') }}
        </n-button>
    </n-space>
    <CustomdataTable
        fixedWidth
        :pagination="pagination"
        :single-line="false"
        :loading="tableLoading"
        :columns="columns"
        :data="dataList"
        :flex-height="undefined" />
</template>

<style lang="scss" scoped></style>
