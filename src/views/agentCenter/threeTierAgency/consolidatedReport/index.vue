<script lang="tsx" setup>
    import { queryAgentReportDailyList } from '@/api';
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

    interface paramsType {
        pageNum: number;
        pageSize: number;
        agentLevel: number | string;
        agentAccName: string;
        startDate: string;
        endDate: string;
    }

    interface resDataType {
        id: number;
        reportDate: string;
        agentAccName: string;
        agentLevel: number;
        parentAgentId: number;
        parentAgentAccName: string;
        childAgentCount: number;
        memberCount: number;
        validBetAmount: number;
        winLossAmount: number;
        newMemberCount: number;
        activeMemberCount: number;
        depositAmount: number;
        withdrawAmount: number;
        betAmount: number;
    }

    const params = ref<paramsType>({
        pageNum: 1,
        pageSize: 20,
        agentLevel: '',
        agentAccName: '',
        startDate: '',
        endDate: '',
    });

    const agentList = ref([
        {
            label: t('全部代理'),
            value: '',
        },
        {
            label: t('总代'),
            value: 0,
        },
        {
            label: t('区域代理'),
            value: 1,
        },
        {
            label: t('基础代理'),
            value: 2,
        },
    ]);

    const { range, tableLoading, searchLoading, resetLoading, pagination, handleQuery, handleupdateRange, handleReset, getData, dataList } = useList<
        paramsType,
        resDataType
    >({
        params,
        queryMethod: queryAgentReportDailyList,
        rangeOptions: ['startDate', 'endDate'],
    });

    const AGENTLEVEL = reactive({
        0: t('总代'),
        1: t('区域代理'),
        2: t('基础代理'),
    });
    const createColumns = ({ viewDetails }: { viewDetails: (rowData: any) => void }): DataTableColumns<Request_API.operationLogResult> => {
        return [
            {
                title: t('代理账号'),
                key: 'agentAccName',
                align: 'center',
                width: 150,
                fixed: 'left',
            },
            {
                title: t('代理级别'),
                key: 'agentLevel',
                align: 'center',
                width: 100,
                render(row: any) {
                    return AGENTLEVEL[row.agentLevel] ?? '-';
                },
            },
            {
                title: t('上级代理'),
                key: 'parentAgentAccName',
                align: 'center',
                width: 150,
            },
            {
                title: t('下级代理数'),
                key: 'childAgentCount',
                align: 'center',
                width: 150,
            },
            {
                title: t('团队会员数'),
                key: 'memberCount',
                align: 'center',
                width: 150,
            },
            {
                title: t('活跃玩家数'),
                key: 'activeMemberCount',
                align: 'center',
                width: 150,
            },
            {
                title: t('团队充值'),
                key: 'depositAmount',
                align: 'center',
                width: 150,
            },
            {
                title: t('团队提款'),
                key: 'withdrawAmount',
                align: 'center',
                width: 150,
            },
            {
                title: t('团队有效投注'),
                key: 'validBetAmount',
                align: 'center',
                width: 150,
            },
            {
                title: t('团队输赢'),
                key: 'winLossAmount',
                align: 'center',
                width: 150,
            },
            {
                title: t('操作'),
                key: 'remark',
                align: 'center',
                fixed: 'right',
                width: 100,
                render(rowData: any) {
                    return (
                        <NSpace justify="center">
                            <IconButton
                                text={t('每日结算明细')}
                                icon="ant-design:profile"
                                type="warning"
                                onClick={() => viewDetails(rowData)}
                                auth="detail"
                            />
                        </NSpace>
                    );
                },
            },
        ];
    };
    const columns = createColumns({
        viewDetails: (row: any) => {
            router.push('/agentCenter/ThreeTierAgency/dailySettlementDetails?agentId=' + row.agentId);
        },
    });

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
        params.value.startDate = getToday().startDate;
        params.value.endDate = getToday().endDate;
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
        params.value.startDate = getYesterday().startDate;
        params.value.endDate = getYesterday().endDate;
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
        params.value.startDate = getWeek().startDate;
        params.value.endDate = getWeek().endDate;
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
        params.value.startDate = getLastWeek().startDate;
        params.value.endDate = getLastWeek().endDate;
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
        params.value.startDate = getMonth().startDate;
        params.value.endDate = getMonth().endDate;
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
        params.value.startDate = getLastMonth().startDate;
        params.value.endDate = getLastMonth().endDate;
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
        dataType.value = '';
        handleReset();
    };
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('账户')" label-placement="left" :show-feedback="false" path="agentAccName">
                <n-input v-model:value="params.agentAccName" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-form-item :label="$t('代理类型')" path="agentType" label-placement="left" :show-feedback="false">
                <n-select v-model:value="params.agentLevel" :options="agentList" class="w-160" />
            </n-form-item>
            <n-form-item :label="$t('统计时间')" label-placement="left" :show-feedback="false">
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
            <n-button type="info" :secondary="dataType !== 'week'" @click="getDataList('week')" :loading="weekLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:contacts-outlined" :size="16" />
                </template>
                {{ $t('本周') }}
            </n-button>
            <n-button type="info" :secondary="dataType !== 'lastWeek'" @click="getDataList('lastWeek')" :loading="lastWeekLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:contacts-outlined" :size="16" />
                </template>
                {{ $t('上周') }}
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
        </n-space>
        <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
