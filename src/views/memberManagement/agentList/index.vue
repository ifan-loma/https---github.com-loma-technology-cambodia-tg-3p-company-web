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

    interface paramsType {
        pageNum: number;
        pageSize: number;
        memberName: string;
        startTime: string;
        endTime: string;
    }

    const params = ref<paramsType>({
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
        useList<paramsType, any>({
            params,
            queryMethod: queryRenrendai,
            rangeOptions: ['startTime', 'endTime'],
            totalKey: 'agencyBetTotalVo',
        });

    const createColumns = (): DataTableColumns<any> => {
        return [
            {
                title: t('会员账号'),
                key: 'memberAccountNumber',
                align: 'center',
                fixed: 'left',
            },
            {
                title: t('层级'),
                key: 'level',
                align: 'center',
            },
            {
                title: t('上级人人代账号'),
                key: 'recommender',
                align: 'center',
            },
            {
                title: t('下级玩家数'),
                key: 'numberOfSubordinateplayers',
                align: 'center',
            },
            {
                title: t('个人有效投注'),
                key: 'betAmount',
                align: 'center',
            },
            {
                title: t('团队有效投注'),
                key: 'teamAmount',
                align: 'center',
            },
            {
                title: t('贡献佣金'),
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
            memberAccountNumber: { value: h('span', { style: { fontWeight: 'bold' } }, '总计') },
            level: { value: h('span', '-') },
            recommender: { value: h('span', '-') },
            numberOfSubordinateplayers: { value: h('span', '-') },
            betAmount: { value: h('span', { style: { fontWeight: 'bold' } }, total.value.totalBetAmount ?? '-') },
            teamAmount: { value: h('span', { style: { fontWeight: 'bold' } }, total.value.totalTeamAmount ?? '-') },
            rebate: { value: h('span', { style: { fontWeight: 'bold' } }, total.value.totalRebate ?? '-') },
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
            <n-form-item :label="$t('会员账号')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.memberName" :placeholder="$t('请输入会员账号')" />
            </n-form-item>
            <n-form-item :label="$t('北京时间查询')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="datetimerange"
                    :default-time="['00:00:00', '23:59:59']"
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
        </n-space>
        <CustomdataTable
            fixedWidth
            :pagination="pagination"
            :single-line="false"
            :loading="tableLoading"
            :columns="columns"
            :data="dataList"
            :remote="true"
            :summary="createSummary"
            summary-placement="bottom" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
