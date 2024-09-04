<script lang="tsx" setup>
    import { postActivityReportPage, exportActivityReportExport } from '@/api';
    import { useList, useLoading } from '@/hooks';
    import { getLastMonth, getMonth, getToday, getYesterday } from '@/utils';
    import { NTag, type DataTableColumns } from 'naive-ui';

    const { t } = useI18n();
    const { loading: todayLoading, setLoading: setTodayLoading } = useLoading();
    const { loading: yesterdayLoading, setLoading: setYesterdayLoading } = useLoading();
    const { loading: monthLoading, setLoading: setMonthLoading } = useLoading();
    const { loading: lastMonthLoading, setLoading: setLastMonthLoading } = useLoading();

    const params = ref<any>({
        pageNum: 1,
        pageSize: 20,
        betDateStart: '',
        betDateEnd: '',
    });
    const dataType = ref('today');

    const timeList = [t('eastern_query'), t('beijing_time')].map(v => ({
        label: v,
        value: v,
    }));
    const timeIndex = ref(null);

    const {
        range,
        dataList,
        tableLoading,
        searchLoading,
        exportLoading,
        resetLoading,
        pagination,
        total,
        subtotal,
        handleQuery,
        handleupdateRange,
        handleReset,
        getData,
        handleExporttable,
    } = useList<Request_API.operationLogParams, Request_API.operationLogResult>({
        params,
        queryMethod: postActivityReportPage,
        rangeOptions: ['betDateStart', 'betDateEnd'],
        totalKey: 'activityReportSummaryVo',
        exportMethod: exportActivityReportExport,
    });

    const columns: DataTableColumns<Request_API.operationLogResult> = [
        {
            title: t('time'),
            key: 'updatedTime',
            align: 'center',
        },
        {
            title: t('total_discounts'),
            key: 'totalDiscountAmount',
            align: 'center',
        },
        {
            title: t('vip_member'),
            key: 'vipBenefitsDiscountsAmount',
            align: 'center',
        },
        {
            title: t('number_of_vip'),
            key: 'vipPromotionDiscountsAmount',
            align: 'center',
        },
        {
            title: t('number_of_new_user'),
            key: 'registerDiscountsAmount',
            align: 'center',
        },
        {
            title: t('number_of_recharge'),
            key: 'rechargeDiscountsAmount',
            align: 'center',
        },
        {
            title: t('number_of_free_spin'),
            key: 'freeMemberCount',
            align: 'center',
        },
        {
            title: t('number_of_super_spin'),
            key: 'supperMemberCount',
            align: 'center',
        },
    ];

    const summary = () => {
        return [
            {
                updatedTime: { value: [h('span', t('total_'))] },
                totalDiscountAmount: { value: h('span', total.value.totalDiscountAmount) },
                vipBenefitsDiscountsAmount: { value: h('span', total.value.vipBenefitsDiscountsAmount) },
                vipPromotionDiscountsAmount: { value: h('span', total.value.vipPromotionDiscountsAmount) },
                registerDiscountsAmount: { value: h('span', total.value.registerDiscountsAmount) },
                rechargeDiscountsAmount: { value: h('span', total.value.rechargeDiscountsAmount) },
                freeMemberCount: { value: h('span', total.value.freeMemberCount) },
                supperMemberCount: { value: h('span', total.value.supperMemberCount) },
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
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('statistical_period')" label-placement="left" :show-feedback="false">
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
            <n-button type="default" :loading="exportLoading" @click="handleExporttable($t('activity_report'))" v-auth="'export'">
                <template #icon>
                    <TheIcon icon="ant-design:export-outlined" :size="16" />
                </template>
                {{ $t('export') }}
            </n-button>
        </n-space>
        <CustomdataTable :summary="summary" :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
