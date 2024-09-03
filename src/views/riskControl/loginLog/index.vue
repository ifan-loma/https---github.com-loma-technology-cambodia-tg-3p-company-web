<script lang="ts" setup>
    import { postLoginLogs } from '@/api';
    import { useList, useLoading } from '@/hooks';
    import { getLastMonth, getMonth, getToday, getWeek, getYesterday } from '@/utils';
    import { NButton, type DataTableColumns } from 'naive-ui';

    const { t } = useI18n();
    const { loading: todayLoading, setLoading: setTodayLoading } = useLoading();
    const { loading: yesterdayLoading, setLoading: setYesterdayLoading } = useLoading();
    const { loading: monthLoading, setLoading: setMonthLoading } = useLoading();
    const { loading: lastMonthLoading, setLoading: setLastMonthLoading } = useLoading();
    const { loading: weekLoading, setLoading: setWeekLoading } = useLoading();

    const dataType = ref('today');

    const params = ref<Request_API.loginLogParams>({
        pageNum: 1,
        pageSize: 20,
        userName: '',
        ipAddress: '',
        loginStartDate: getToday().startDate,
        loginEndDate: getToday().endDate,
    });

    const { range, dataList, tableLoading, searchLoading, resetLoading, handleQuery, handleupdateRange, handleReset, getData, pagination } = useList<
        Request_API.loginLogParams,
        Request_API.loginLogResult
    >({
        params,
        queryMethod: postLoginLogs,
        rangeOptions: ['loginStartDate', 'loginEndDate'],
    });

    const columns: DataTableColumns<Request_API.loginLogResult> = [
        {
            title: t('用户账号'),
            key: 'userName',
            align: 'center',
            width: 200,
            fixed: 'left',
        },
        {
            title: t('登录时间'),
            key: 'loginTime',
            align: 'center',
            width: 200,
        },
        {
            title: t('登录IP'),
            key: 'ipAddress',
            align: 'center',
            width: 200,
        },

        {
            title: t('设备终端号'),
            key: 'deviceNumber',
            align: 'center',
            width: 300,
        },

        {
            title: t('登录地区'),
            key: 'ipLocation',
            align: 'center',
            width: 200,
            fixed: 'right',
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
            case 'month':
                getMonthDate();
                break;
            case 'lastMonth':
                getLastMonthDate();
                break;
        }
    };
    const getTodayDate = async () => {
        params.value.loginStartDate = getToday().startDate;
        params.value.loginEndDate = getToday().endDate;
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
        params.value.loginStartDate = getYesterday().startDate;
        params.value.loginEndDate = getYesterday().endDate;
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
        params.value.loginStartDate = getWeek().startDate;
        params.value.loginEndDate = getWeek().endDate;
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

    const getMonthDate = async () => {
        params.value.loginStartDate = getMonth().startDate;
        params.value.loginEndDate = getMonth().endDate;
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
        params.value.loginStartDate = getLastMonth().startDate;
        params.value.loginEndDate = getLastMonth().endDate;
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
            <n-form-item :label="$t('用户账号')" label-placement="left" :show-feedback="false">
                <CustomInput v-model:value="params.userName" />
            </n-form-item>
            <n-form-item :label="$t('IP')" label-placement="left" :show-feedback="false">
                <CustomInput v-model:value="params.ipAddress" />
            </n-form-item>
            <n-form-item :label="$t('登录时间')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="datetimerange"
                    :default-time="['00:00:00', '23:59:59']"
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
            <n-button type="info" :secondary="dataType !== 'week'" @click="getDataList('week')" :loading="weekLoading">
                <template #icon>
                    <TheIcon icon="ant-design:contacts-outlined" :size="16" />
                </template>
                {{ $t('本周') }}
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
            <n-button type="primary" @click="handleQuery" :loading="searchLoading">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('查询') }}
            </n-button>

            <n-button @click="_handleReset" color="#ef9f1d" :loading="resetLoading">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('重置') }}
            </n-button>
        </n-space>
        <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" />
    </CommonPage>
</template>
