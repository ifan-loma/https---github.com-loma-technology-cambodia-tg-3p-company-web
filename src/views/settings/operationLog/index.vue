<script lang="tsx" setup>
    import { postOperationLogs, postOperationLogPageDropdown } from '@/api';
    import { useList, useLoading } from '@/hooks';
    import { getLastMonth, getMonth, getToday, getYesterday } from '@/utils';
    import { NTag, type DataTableColumns } from 'naive-ui';

    const { t } = useI18n();
    const { loading: todayLoading, setLoading: setTodayLoading } = useLoading();
    const { loading: yesterdayLoading, setLoading: setYesterdayLoading } = useLoading();
    const { loading: monthLoading, setLoading: setMonthLoading } = useLoading();
    const { loading: lastMonthLoading, setLoading: setLastMonthLoading } = useLoading();

    const params = ref<Request_API.operationLogParams>({
        pageNum: 1,
        pageSize: 20,
        // operationStartDate: getToday().startDate,
        // operationEndDate: getToday().endDate,
        operationPage: null,
        type: 1,
        operationIP: '',
    });
    const dataType = ref('today');

    const { range, dataList, tableLoading, searchLoading, resetLoading, pagination, handleQuery, handleupdateRange, handleReset, getData } = useList<
        Request_API.operationLogParams,
        Request_API.operationLogResult
    >({
        params,
        queryMethod: postOperationLogs,
        // rangeOptions: ['operationStartDate', 'operationEndDate'],
    });

    const columns: DataTableColumns<Request_API.operationLogResult> = [
        {
            title: t('操作页面'),
            key: 'operationPageName',
            align: 'center',
            width: 250,
            ellipsis: {
                tooltip: true,
            },
        },
        {
            title: t('操作类型'),
            key: 'operationType',
            align: 'center',
            width: 150,
            render(row) {
                return row.operationType === 1 ? (
                    <NTag type="success">{t('新增')}</NTag>
                ) : row.operationType === 2 ? (
                    <NTag type="info">{t('修改')}</NTag>
                ) : row.operationType === 3 ? (
                    <NTag type="error">{t('删除')}</NTag>
                ) : (
                    ''
                );
            },
        },
        {
            title: t('操作功能'),
            key: 'operationFunction',
            align: 'center',
            width: 200,
        },

        {
            title: t('操作前'),
            key: 'operationBefore',
            align: 'center',
            width: 200,
            ellipsis: {
                tooltip: true,
            },
        },
        {
            title: t('操作后'),
            key: 'operationAfter',
            align: 'center',
            width: 200,
            ellipsis: {
                tooltip: true,
            },
        },
        {
            title: t('操作人'),
            key: 'operated',
            align: 'center',
            width: 200,
        },
        {
            title: t('操作IP'),
            key: 'operateIp',
            align: 'center',
            width: 200,
        },
        {
            title: t('操作时间'),
            key: 'operationTime',
            align: 'center',
            width: 200,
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
            case 'month':
                getMonthDate();
                break;
            case 'lastMonth':
                getLastMonthDate();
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

    const getMonthDate = async () => {
        params.value.operationStartDate = getMonth().startDate;
        params.value.operationEndDate = getMonth().endDate;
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
        params.value.operationStartDate = getLastMonth().startDate;
        params.value.operationEndDate = getLastMonth().endDate;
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
        handleReset;
        initRange();
        dataType.value = 'today';
    };

    const initRange = () => {
        range.value = [getToday().startTime, getToday().endTime];
    };

    initRange();

    const optionList = [
        { value: 1, label: t('操作人') },
        { value: 2, label: t(' 操作IP') },
    ];
    const operationLogDropDown = ref([]);

    const _postOperationLogPageDropdown = async () => {
        const { datas } = await postOperationLogPageDropdown({ params: {} });
        operationLogDropDown.value = datas;
    };
    _postOperationLogPageDropdown();
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('操作页面')">
                <n-select
                    class="w-180"
                    v-model:value="params.operationPage"
                    :options="operationLogDropDown"
                    value-field="operationPageVal"
                    label-field="operationPage" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false">
                <n-select class="w-180" v-model:value="params.type" :options="optionList" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false">
                <CustomInput v-model:value="params.operationIP" />
            </n-form-item>
            <!-- <n-form-item :label="$t('操作时间')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="daterange"
                    :start-placeholder="$t('开始日期')"
                    :end-placeholder="$t('结束日期')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item> -->
            <!-- <n-button type="info" :secondary="dataType !== 'today'" @click="getDataList('today')" :loading="todayLoading">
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
            </n-button> -->
            <n-button type="primary" @click="handleQuery" :loading="searchLoading">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('查询') }}
            </n-button>
            <n-button @click="handleReset" type="warning" :loading="resetLoading">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('重置') }}
            </n-button>
        </n-space>
        <CustomdataTable
            fixedWidth
            :pagination="pagination"
            :single-line="false"
            :loading="tableLoading"
            :columns="columns"
            :data="dataList"
            :remote="true" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
