<script lang="tsx" setup>
    import { queryMerchantAgentOperationList } from '@/api';
    import { useList, useLoading } from '@/hooks';
    import { getLastMonth, getLastWeek, getMonth, getToday, getWeek, getYesterday } from '@/utils';
    import { type DataTableColumns } from 'naive-ui';

    const { t } = useI18n();
    const { loading: todayLoading, setLoading: setTodayLoading } = useLoading();
    const { loading: yesterdayLoading, setLoading: setYesterdayLoading } = useLoading();
    const { loading: monthLoading, setLoading: setMonthLoading } = useLoading();
    const { loading: lastMonthLoading, setLoading: setLastMonthLoading } = useLoading();
    const { loading: weekLoading, setLoading: setWeekLoading } = useLoading();
    const { loading: lastWeekLoading, setLoading: setLastWeekLoading } = useLoading();

    interface paramsType {
        pageNum: number;
        pageSize: number;
        queryType: number;
        queryValue: string;
        startDateTime: string;
        endDateTime: string;
    }

    interface resDataType {
        operationPageName: string; //操作页面
        operationType: number; //操作类型
        operationFunction: string; //操作功能
        operated: string; //操作人
        operationTime: string; //操作时间
        operationBefore: string; //操作前
        operationAfter: string; //操作后
        remark: string; //备注
    }
    const params = ref<paramsType>({
        pageNum: 1,
        pageSize: 20,
        queryType: 1,
        queryValue: '',
        startDateTime: '',
        endDateTime: '',
    });
    const dataType = ref('');

    const { range, dataList, tableLoading, searchLoading, resetLoading, pagination, handleQuery, handleupdateRange, handleReset, getData } = useList<
        paramsType,
        resDataType
    >({
        params,
        queryMethod: queryMerchantAgentOperationList,
        rangeOptions: ['startDateTime', 'endDateTime'],
    });

    const QUERYTYPE = ref([
        {
            label: t('操作人'),
            value: 1,
        },
    ]);

    const OPERATIONTYPE = reactive({
        1: t('新增'),
        2: t('编辑'),
        3: t('删除'),
    });

    const columns: DataTableColumns<resDataType> = [
        {
            title: t('操作页面'),
            key: 'operationPageName',
            align: 'center',
            fixed: 'left',
            width: 150,
        },
        {
            title: t('操作类型'),
            key: 'operationType',
            align: 'center',
            width: 150,
            render(row: any) {
                return OPERATIONTYPE[row.operationType];
            },
        },
        {
            title: t('操作功能'),
            key: 'operationFunction',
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
            width: 150,
        },
        {
            title: t('操作时间'),
            key: 'operationTime',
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
            title: t('备注'),
            key: 'remark',
            align: 'center',
            fixed: 'right',
            width: 200,
            ellipsis: {
                tooltip: true,
            },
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
        params.value.startDateTime = getToday().startDate;
        params.value.endDateTime = getToday().endDate;
        range.value = [];
        range.value[0] = getToday().startTime;
        range.value[1] = getToday().endTime;
        setTodayLoading(true);
        try {
            dataType.value = 'today';
            await getData();
        } finally {
            setTodayLoading(false);
        }
    };

    const getYesterdayDate = async () => {
        params.value.startDateTime = getYesterday().startDate;
        params.value.endDateTime = getYesterday().endDate;
        range.value = [];
        range.value[0] = getYesterday().startTime;
        range.value[1] = getYesterday().endTime;
        setYesterdayLoading(true);
        try {
            dataType.value = 'yesterday';
            await getData();
        } finally {
            setYesterdayLoading(false);
        }
    };

    const getWeekDate = async () => {
        params.value.startDateTime = getWeek().startDate;
        params.value.endDateTime = getWeek().endDate;
        range.value = [];
        range.value[0] = getWeek().startTime;
        range.value[1] = getWeek().endTime;
        setWeekLoading(true);
        try {
            dataType.value = 'week';
            await getData();
        } finally {
            setWeekLoading(false);
        }
    };

    const getLastWeekDate = async () => {
        params.value.startDateTime = getLastWeek().startDate;
        params.value.endDateTime = getLastWeek().endDate;
        range.value = [];
        range.value[0] = getLastWeek().startTime;
        range.value[1] = getLastWeek().endTime;
        setLastWeekLoading(true);
        try {
            dataType.value = 'lastWeek';
            await getData();
        } finally {
            setLastWeekLoading(false);
        }
    };

    const getMonthDate = async () => {
        params.value.startDateTime = getMonth().startDate;
        params.value.endDateTime = getMonth().endDate;
        range.value = [];
        range.value[0] = getMonth().startTime;
        range.value[1] = getMonth().endTime;
        setMonthLoading(true);
        try {
            dataType.value = 'month';
            await getData();
        } finally {
            setMonthLoading(false);
        }
    };

    const getLastMonthDate = async () => {
        params.value.startDateTime = getLastMonth().startDate;
        params.value.endDateTime = getLastMonth().endDate;
        range.value = [];
        range.value[0] = getLastMonth().startTime;
        range.value[1] = getLastMonth().endTime;
        setLastMonthLoading(true);
        try {
            dataType.value = 'lastMonth';
            await getData();
        } finally {
            setLastMonthLoading(false);
        }
    };

    const _handleReset = () => {
        handleReset();
        dataType.value = '';
    };
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false">
                <n-input-group>
                    <n-select v-model:value="params.queryType" :options="QUERYTYPE" class="w-160" />
                    <n-input v-model:value="params.queryValue" />
                </n-input-group>
            </n-form-item>
            <n-form-item :label="$t('操作时间')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="datetimerange"
                    :default-time="['00:00:00', '23:59:59']"
                    :start-placeholder="$t('开始日期')"
                    :end-placeholder="$t('结束日期')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>
        </n-space>
        <n-space inline class="mb-10">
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
        </n-space>
        <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
