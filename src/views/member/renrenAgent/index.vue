<script lang="tsx" setup>
    import { queryRenrendai } from '@/api';
    import { TheIcon } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import { getToday } from '@/utils';
    import { DataTableColumns, DataTableCreateSummary } from 'naive-ui';
    defineOptions({
        name: 'renrenAgent',
    });
    const { t } = useI18n();

    const params = ref({
        pageNum: 1,
        pageSize: 20,
        memberName: '',
        startTime: getToday().startDate,
        endTime: getToday().endDate,
    });

    const { tableLoading, handleReset, range, getData, pagination, searchLoading, handleQuery, resetLoading, handleupdateRange, dataList, total } =
        useList({
            params,
            rangeOptions: ['startTime', 'endTime'],
            queryMethod: queryRenrendai,
            isInit: false,
            totalKey: 'agencyBetTotalVo',
        });

    const createColumns = (): DataTableColumns<any> => {
        return [
            {
                title: t('member_account'),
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
                key: 'subCount',
                align: 'center',
            },
            {
                title: t('Direct_player_number'),
                key: 'directCount',
                align: 'center',
            },
            {
                title: t('Number_of_Affiliated_Players'),
                key: 'affiliatedCount',
                align: 'center',
            },
            {
                title: t('personal_valid'),
                key: 'personValidAmount',
                align: 'center',
            },
            {
                title: t('team_valid'),
                key: 'teamValidAmount',
                align: 'center',
            },
            {
                title: t('commission_contribution'),
                key: 'commissionAmount',
                align: 'center',
            },
            {
                title: t('deposit_amount'),
                key: 'rechargeAmount',
                align: 'center',
            },
            {
                title: t('Deposit_amount_commission'),
                key: 'rechargeCommissionAmount',
                align: 'center',
            },
            {
                title: t('Profit_and_loss'),
                key: 'winLossAmount',
                align: 'center',
            },
            {
                title: t('Profit_and_loss_amount_commission'),
                key: 'winLossCommissionAmount',
                align: 'center',
            },
        ];
    };

    const columns = createColumns();

    //总计
    const createSummary: DataTableCreateSummary = () => {
        return {
            memberAccountNumber: { value: h('span', { style: { fontWeight: 'bold', color: '#ed1324' } }, t('total_')) },
            personValidAmount: {
                value: h(
                    'span',
                    { style: { fontWeight: 'bold', color: Number(total.value?.totalBetAmount) > 0 ? '#ed1324' : '#008000' } },
                    total.value?.totalBetAmount ?? '-',
                ),
            },
            teamValidAmount: {
                value: h(
                    'span',
                    { style: { fontWeight: 'bold', color: Number(total.value?.totalTeamAmount) > 0 ? '#ed1324' : '#008000' } },
                    total.value?.totalTeamAmount ?? '-',
                ),
            },
            commissionAmount: {
                value: h(
                    'span',
                    { style: { fontWeight: 'bold', color: Number(total.value?.totalRebate) > 0 ? '#ed1324' : '#008000' } },
                    total.value?.totalRebate ?? '-',
                ),
            },
        };
    };

    //重置恢复初始化
    const _handleReset = () => {
        handleReset();
        range.value = [getToday().startTime, getToday().endTime];
        params.value.startTime = getToday().startDate;
        params.value.endTime = getToday().endDate;
        dateType.value = 1;
    };

    //更修日期查询
    const dateType = ref(1);
    const setDataTime = (timeData: any, timestampData: any, type: number) => {
        dateType.value = type;
        params.value.startTime = timeData[0];
        params.value.endTime = timeData[1];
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
        range.value = [getToday().startTime, getToday().endTime];
    });
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-10 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('member_account')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.memberName" :placeholder="$t('please_enter_the_member')" />
            </n-form-item>
            <n-form-item :label="$t('date')" path="date" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="datetimerange"
                    :default-time="['00:00:00', '23:59:59']"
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
        <CustomdataTable
            :pagination="pagination"
            :loading="tableLoading"
            :columns="columns"
            :data="dataList"
            :summary="createSummary"
            summary-placement="bottom" />
    </CommonPage>
</template>
