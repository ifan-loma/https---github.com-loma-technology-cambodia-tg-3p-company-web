<script lang="tsx" setup>
    import { postMemberGeneralReportPage, exportMemberGeneralReportExport } from '@/api';
    import { useList, useLoading } from '@/hooks';
    import { getLastMonth, getMonth, getToday, getYesterday } from '@/utils';
    import { type DataTableColumns } from 'naive-ui';

    const { t } = useI18n();
    const { loading: todayLoading, setLoading: setTodayLoading } = useLoading();
    const { loading: yesterdayLoading, setLoading: setYesterdayLoading } = useLoading();
    const { loading: monthLoading, setLoading: setMonthLoading } = useLoading();
    const { loading: lastMonthLoading, setLoading: setLastMonthLoading } = useLoading();

    const params = ref<any>({
        pageNum: 1,
        pageSize: 20,
        memberId: 0,
        vipLevel: 0,
        memberAccount: '',
        dateStart: '',
        dateEnd: '',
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
        subtotal,
        total,
        exportLoading,
        handleQuery,
        handleupdateRange,
        handleReset,
        getData,
        handleExporttable,
    } = useList<Request_API.operationLogParams, Request_API.operationLogResult>({
        params,
        queryMethod: postMemberGeneralReportPage,
        rangeOptions: ['dateStart', 'dateEnd'],
        totalKey: 'memberGeneralReportSummaryVo',
        exportMethod: exportMemberGeneralReportExport,
    });

    const columns: DataTableColumns<Request_API.operationLogResult> = [
        {
            title: t('会员账号'),
            key: 'memberAccount',
            align: 'center',
        },
        {
            title: t('VIP等级'),
            key: 'vipLevel',
            align: 'center',
        },
        {
            title: t('基层代理'),
            key: 'baseProxy',
            align: 'center',
        },
        {
            title: t('投注次数'),
            key: 'betAmount',
            align: 'center',
        },
        {
            title: t('投注金额'),
            key: 'betCount',
            align: 'center',
        },
        {
            title: t('有效投注金额'),
            key: 'betEffectiveAmount',
            align: 'center',
        },
        {
            title: t('用户输赢'),
            key: 'userWinLossAmount',
            align: 'center',
        },
        {
            title: t('洗码金额'),
            key: 'washAmount',
            align: 'center',
        },
        {
            title: t('人人代佣金'),
            key: 'p2PCommissionAmount',
            align: 'center',
        },
        {
            title: t('提款手续费'),
            key: 'withdrawalHandlingFee',
            align: 'center',
        },
        {
            title: t('充值金额'),
            key: 'rechargeAmount',
            align: 'center',
        },
        {
            title: t('提款金额'),
            key: 'withdrawalAmount',
            align: 'center',
        },
        {
            title: t('红利'),
            key: 'bonusAmount',
            align: 'center',
        },
    ];

    const summary = () => {
        return [
            {
                memberAccount: { value: [h('span', t('小计'))] },
                vipLevel: { value: h('span', total.value.vipLevel) },
                baseProxy: { value: h('span', total.value.baseProxy) },
                betAmount: { value: h('span', total.value.betAmount) },
                betCount: { value: h('span', total.value.betCount) },
                betEffectiveAmount: { value: h('span', total.value.betEffectiveAmount) },
                userWinLossAmount: { value: h('span', total.value.userWinLossAmount) },
                washAmount: { value: h('span', total.value.washAmount) },
                p2PCommissionAmount: { value: h('span', total.value.p2PCommissionAmount) },
                withdrawalHandlingFee: { value: h('span', total.value.withdrawalHandlingFee) },
                rechargeAmount: { value: h('span', total.value.rechargeAmount) },
                withdrawalAmount: { value: h('span', total.value.withdrawalAmount) },
                bonusAmount: { value: h('span', total.value.bonusAmount) },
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
            <n-form-item :label="$t('会员账号')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.userId" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-form-item :label="$t('VIP等级')" label-placement="left" :show-feedback="false">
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
            <n-button type="info" :secondary="dataType !== 'today'" @click="getDataList('today')" :loading="todayLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:contacts-outlined" :size="16" />
                </template>
                {{ $t('今日') }}
            </n-button>
            <n-button
                type="info"
                :secondary="dataType !== 'yesterday'"
                @click="getDataList('yesterday')"
                :loading="yesterdayLoading"
                v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:contacts-outlined" :size="16" />
                </template>
                {{ $t('昨日') }}
            </n-button>
            <n-button type="info" :secondary="dataType !== 'month'" @click="getDataList('month')" :loading="monthLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:contacts-outlined" :size="16" />
                </template>
                {{ $t('本月') }}
            </n-button>
            <n-button
                type="info"
                :secondary="dataType !== 'lastMonth'"
                @click="getDataList('lastMonth')"
                :loading="lastMonthLoading"
                v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:contacts-outlined" :size="16" />
                </template>
                {{ $t('上月') }}
            </n-button>
            <n-button type="primary" @click="handleQuery" :loading="searchLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('查询') }}
            </n-button>
            <n-button @click="_handleReset" type="warning" :loading="resetLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('重置') }}
            </n-button>
            <n-button type="default" :loading="exportLoading" @click="handleExporttable($t('会员总报表'))" v-auth="'export'">
                <template #icon>
                    <TheIcon icon="ant-design:export-outlined" :size="16" />
                </template>
                {{ $t('导出') }}
            </n-button>
        </n-space>
        <CustomdataTable :summary="summary" :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
