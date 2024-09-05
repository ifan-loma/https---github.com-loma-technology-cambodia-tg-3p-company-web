<!--
 * @Author: your name
 * @Date: 2024-03-07 10:19:48
 * @LastEditors: your name
 * @LastEditTime: 2024-04-06 09:28:33
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\memberManagement\agentList\index.vue
-->
<script lang="tsx" setup>
    import { queryRenrendai } from '@/api';
    import { TheIcon } from '@/components/custom/index';
    import { useList, useLoading } from '@/hooks';
    import { getLastMonth, getLastWeek, getMonth, getToday, getWeek, getYesterday } from '@/utils';
    import { DataTableColumns, DataTableCreateSummary } from 'naive-ui';

    const { t } = useI18n();

    const params = ref<Request_API.queryListAgencyPageParams>({
        pageNum: 1,
        pageSize: 20,
        memberName: '',
        startTime: '',
        endTime: '',
    });

    const { loading: todayLoading, setLoading: setTodayLoading } = useLoading();
    const { loading: yesterdayLoading, setLoading: setYesterdayLoading } = useLoading();
    const { loading: monthLoading, setLoading: setMonthLoading } = useLoading();
    const { loading: lastMonthLoading, setLoading: setLastMonthLoading } = useLoading();
    const { loading: weekLoading, setLoading: setWeekLoading } = useLoading();
    const { loading: lastWeekLoading, setLoading: setLastWeekLoading } = useLoading();

    const { handleupdateRange, tableLoading, handleReset, pagination, searchLoading, handleQuery, resetLoading, range, dataList, getData, total } =
        useList<Request_API.queryListAgencyPageParams, Request_API.queryListAgencyPageResult, Request_API.queryListAgencyPageTotalResult>({
            params,
            queryMethod: queryRenrendai,
            rangeOptions: ['startTime', 'endTime'],
            totalKey: 'agencyBetTotalVo',
        });

    const createColumns = (): DataTableColumns<any> => {
        return [
            {
                title: t('member_account_'),
                key: 'memberAccountNumber',
                align: 'center',
                fixed: 'left',
            },
            {
                title: t('level_'),
                key: 'level',
                align: 'center',
            },
            {
                title: t('superior_agent_account'),
                key: 'recommender',
                align: 'center',
            },
            {
                title: t('number_of_subordinate'),
                key: 'numberOfSubordinateplayers',
                align: 'center',
            },
            {
                title: t('personal_valid'),
                key: 'betAmount',
                align: 'center',
            },
            {
                title: t('team_valid'),
                key: 'teamAmount',
                align: 'center',
            },
            {
                title: t('commission_contribution'),
                key: 'rebate',
                align: 'center',
                fixed: 'right',
            },
        ];
    };

    const columns = createColumns();

    const dataType = ref('');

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
        params.value.startTime = getToday().startDate;
        params.value.endTime = getToday().endDate;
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
        params.value.startTime = getYesterday().startDate;
        params.value.endTime = getYesterday().endDate;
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
        params.value.startTime = getWeek().startDate;
        params.value.endTime = getWeek().endDate;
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
        params.value.startTime = getLastWeek().startDate;
        params.value.endTime = getLastWeek().endDate;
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
        params.value.startTime = getMonth().startDate;
        params.value.endTime = getMonth().endDate;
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
        params.value.startTime = getLastMonth().startDate;
        params.value.endTime = getLastMonth().endDate;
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

    //总计
    const createSummary: DataTableCreateSummary = () => {
        return {
            memberAccountNumber: { value: h('span', { style: { fontWeight: 'bold' } }, t('total_')) },
            level: { value: h('span', '-') },
            recommender: { value: h('span', '-') },
            numberOfSubordinateplayers: { value: h('span', '-') },
            betAmount: { value: h('span', { style: { fontWeight: 'bold' } }, total.value?.totalBetAmount ?? '-') },
            teamAmount: { value: h('span', { style: { fontWeight: 'bold' } }, total.value?.totalTeamAmount ?? '-') },
            rebate: { value: h('span', { style: { fontWeight: 'bold' } }, total.value?.totalRebate ?? '-') },
        };
    };
    const _handleReset = () => {
        dataType.value = '';
        handleReset();
    };
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('member_account_')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.memberName" :placeholder="$t('please_enter_the_member')" />
            </n-form-item>
            <n-form-item :label="$t('beijing_time')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="datetimerange"
                    :default-time="['00:00:00', '23:59:59']"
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
        </n-space>
        <n-space inline class="mb-10">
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
        <CustomdataTable
            :pagination="pagination"
            :loading="tableLoading"
            :columns="columns"
            :data="dataList"
            :summary="createSummary"
            summary-placement="bottom" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
