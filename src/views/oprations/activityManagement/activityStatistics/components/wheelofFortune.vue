<script lang="tsx" setup>
    import { postOperationLogs } from '@/api';
    import { useList, useLoading } from '@/hooks';
    import { getLastMonth, getLastWeek, getMonth, getToday, getWeek, getYesterday } from '@/utils';
    import { DataTableColumns, NButton, NSpace } from 'naive-ui';
    import { IconButton } from '~/src/components/custom';

    const { t } = useI18n();

    const router = useRouter();
    const { loading: todayLoading, setLoading: setTodayLoading } = useLoading();
    const { loading: yesterdayLoading, setLoading: setYesterdayLoading } = useLoading();
    const { loading: monthLoading, setLoading: setMonthLoading } = useLoading();
    const { loading: lastMonthLoading, setLoading: setLastMonthLoading } = useLoading();
    const { loading: weekLoading, setLoading: setWeekLoading } = useLoading();
    const { loading: lastWeekLoading, setLoading: setLastWeekLoading } = useLoading();

    const params = ref<Request_API.operationLogParams>({
        pageNum: 1,
        pageSize: 20,
        userId: '',
        operationStartDate: getToday().startDate,
        operationEndDate: getToday().endDate,
    });
    const dataType = ref('today');

    const agentList = ['全部代理', '总代', '区域代理', '基础代理'].map(v => ({
        label: v,
        value: v,
    }));
    const agentType = ref('全部代理');

    const { range, tableLoading, searchLoading, resetLoading, pagination, handleQuery, handleupdateRange, handleReset, getData } = useList<
        Request_API.operationLogParams,
        Request_API.operationLogResult
    >({
        params,
        queryMethod: postOperationLogs,
        rangeOptions: ['operationStartDate', 'operationEndDate'],
    });

    const dataList = ref([
        {
            operationPageName: '34324',
            operationType: '23423',
        },
    ]);

    const columns: DataTableColumns<Request_API.operationLogResult> = [
        {
            title: t('代理账号'),
            key: 'operationPageName',
            align: 'center',
            width: 200,
        },
        {
            title: t('代理级别'),
            key: 'operationType',
            align: 'center',
            width: 200,
        },
        {
            title: t('上级代理'),
            key: 'operationDescription',
            align: 'center',
            width: 200,
        },
        {
            title: t('下级代理数'),
            key: 'operated',
            align: 'center',
            width: 200,
        },
        {
            title: t('团队会员数'),
            key: 'operationTime',
            align: 'center',
            width: 200,
        },
        {
            title: t('活跃玩家数'),
            key: 'operationBefore',
            align: 'center',
            width: 200,
        },
        {
            title: t('团队充值'),
            key: 'operationAfter',
            align: 'center',
            width: 200,
        },
        {
            title: t('团队提款'),
            key: 'remark',
            align: 'center',
            width: 200,
        },
        {
            title: t('团队有效投注'),
            key: 'remark',
            align: 'center',
            width: 200,
        },
        {
            title: t('团队输赢'),
            key: 'remark',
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

    const getWeekDate = async () => {
        params.value.operationStartDate = getWeek().startDate;
        params.value.operationEndDate = getWeek().endDate;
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
        params.value.operationStartDate = getLastWeek().startDate;
        params.value.operationEndDate = getLastWeek().endDate;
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
        :flex-height="undefined"
        :remote="true" />
</template>

<style lang="scss" scoped></style>
