<script lang="tsx" setup>
    import { queryComprehensiveReport } from '@/api';
    import { useList } from '@/hooks';
    import { getToday } from '@/utils';
    import { NButton, type DataTableColumns } from 'naive-ui';
    import { TheIcon } from '~/src/components/custom';

    defineOptions({
        name: 'comprehensiveReport',
    });

    const { t } = useI18n();

    const params = ref({
        pageNum: 1,
        pageSize: 20,
        agentAccount: '',
        dateType: 2,
        betDate: getToday().startDateWithoutTime,
        betDateEnd: getToday().startDateWithoutTime,
    });

    const timeList = [
        {
            label: t('beijing_time'),
            value: 2,
        },
        {
            label: t('eastern_query'),
            value: 1,
        },
    ];

    const { range, dataList, tableLoading, searchLoading, resetLoading, pagination, handleQuery, handleupdateRange, handleReset, getData } = useList({
        params,
        queryMethod: queryComprehensiveReport,
        rangeOptions: ['betDate', 'betDateEnd'],
    });

    const columns: DataTableColumns = [
        {
            title: t('agent_account'),
            key: 'agentAccount',
            align: 'left',
            fixed: 'left',
        },
        {
            title: t('superior_agent'),
            key: 'parentAgentAccount',
            align: 'centter',
        },
        {
            title: t('agent_level'),
            key: 'proxyTiers',
            align: 'centter',
        },
        {
            title: t('number_of_lower-level'),
            key: 'subAgentCount',
            align: 'center',
        },
        {
            title: t('Team_player_count'),
            key: 'teamMemberCount',
            align: 'center',
        },
        {
            title: t('Number_of_active_players'),
            key: 'activePlayers',
            align: 'center',
        },
        {
            title: t('Team_performance_turnover'),
            key: 'teamPerformance',
            align: 'center',
        },
        {
            title() {
                return (
                    <NSpace justify="center">
                        <span>{{ default: () => t('Team_wins_and_loses') }}</span>
                        <span class="text-12 text-red-600">
                            {{ default: () => '（' + t('Positive_numbers_make_profits_for_the_platform') + '）' }}
                        </span>
                    </NSpace>
                );
            },
            key: 'teamWinLossAmount',
            align: 'center',
        },
        {
            title: t('Team_recharge'),
            key: 'teamRechargeAmount',
            align: 'center',
        },
        {
            title: t('Team_withdrawal'),
            key: 'teamWithdrawalAmount',
            align: 'center',
        },
    ];

    //重置恢复初始化
    const _handleReset = () => {
        handleReset();
        range.value = [getToday().startTime, getToday().endTime];
        params.value.betDateStart = getToday().startDateWithoutTime;
        params.value.betDateEnd = getToday().endDateWithoutTime;
        dateType.value = 2;
    };

    //更修日期查询
    const dateType = ref(1);
    const setDataTime = (timeData: any, timestampData: any, type: number) => {
        dateType.value = type;
        params.value.betDateStart = timeData[0];
        params.value.betDateEnd = timeData[1];
        range.value = [];
        range.value[0] = timestampData[0];
        range.value[1] = timestampData[1];
        getData();
    };

    const _handleupdateRange = (val: any) => {
        dateType.value = 0;
        handleupdateRange(val);
    };

    //初始化默认今日
    onMounted(() => {
        range.value = [getToday().startDateWithoutTime, getToday().endDateWithoutTime];
    });
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-10 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('agent_account')" label-placement="left" :show-feedback="false">
                <CustomInput v-model:value="params.agentAccount" :placeholder="$t('agent_account')" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false">
                <n-select v-model:value="params.dateType" :options="timeList" class="w-160" />
                <n-date-picker
                    class="w-280"
                    v-model:value="range"
                    type="daterange"
                    :start-placeholder="$t('start_date')"
                    :end-placeholder="$t('end_date')"
                    @update:formatted-value="_handleupdateRange" />
            </n-form-item>
            <n-button type="success" @click="handleQuery" :loading="searchLoading">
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
        <n-space justify="space-between" class="mb-2">
            <CustomDate @setDataTime="setDataTime" :dataType="dateType" />
        </n-space>
        <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" />
    </CommonPage>
</template>
