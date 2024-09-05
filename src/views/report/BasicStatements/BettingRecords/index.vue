<script lang="tsx" setup>
    import { exportBetRecordReportExport, postBetRecordPage } from '@/api';
    import { useList } from '@/hooks';
    import { type DataTableColumns } from 'naive-ui';
    import { getToday } from '~/src/utils';

    const { t } = useI18n();

    const params = ref<any>({
        pageNum: 1,
        pageSize: 20,
        memberName: '',
        memberNameThird: '',
        betNo: '',
        venueCode: 'AG',
        gameCategoryId: null,
        gameId: null,
        betOrderStatus: null,
        searchDateType: null,
        dateStart: getToday().startDate,
        dateEnd: getToday().endDate,
    });

    const timeList = [t('all'), t('baccarat'), t('dragon_tiger'), t('niu_niu')].map(v => ({
        label: v,
        value: v,
    }));

    const {
        range,
        dataList,
        tableLoading,
        searchLoading,
        resetLoading,
        total,
        pagination,
        exportLoading,
        getData,
        handleQuery,
        handleupdateRange,
        handleReset,
        handleExporttable,
    } = useList({
        params,
        queryMethod: postBetRecordPage,
        rangeOptions: ['dateStart', 'dateEnd'],
        totalKey: 'gameBetStatisticsVo',
        exportMethod: exportBetRecordReportExport,
    });

    const columns: DataTableColumns = [
        {
            title: t('member_account_'),
            key: 'memberId',
            align: 'center',
        },
        {
            title: t('phone_number'),
            key: 'memberPhone',
            align: 'center',
        },
        {
            title: t('third-party_member'),
            key: 'memberIdThird',
            align: 'center',
            width: 200,
        },
        {
            title: t('bet_number'),
            key: 'betNo',
            align: 'center',
            width: 200,
        },
        {
            title: t('game'),
            key: 'gameId',
            align: 'center',
        },
        {
            title: t('betting_content'),
            key: 'betContent',
            align: 'center',
        },
        {
            title: t('bet_amount'),
            key: 'betAmount',
            align: 'center',
        },
        {
            title: t('valid_bet_'),
            key: 'effectiveBetAmount',
            align: 'center',
        },
        {
            title: t('win/loss'),
            key: 'lossWinAmount',
            align: 'center',
        },
        {
            title: t('status'),
            key: 'betOrderStatus',
            align: 'center',
        },
        {
            title: t('betting_time'),
            key: 'betDate',
            align: 'center',
        },
        {
            title: t('settlement_time'),
            key: 'settleDate',
            align: 'center',
        },
    ];

    const summary = () => {
        return [
            {
                memberId: { value: [h('span', t('total_'))] },
                memberPhone: { value: h('span', total.value.memberPhone) },
                memberIdThird: { value: h('span', total.value.memberIdThird) },
                betNo: { value: h('span', total.value.betNo) },
                gameId: { value: h('span', total.value.gameId) },
                betContent: { value: h('span', total.value.betContent) },
                betAmount: { value: h('span', total.value.betAmount) },
                effectiveBetAmount: { value: h('span', total.value.effectiveBetAmount) },
                lossWinAmount: { value: h('span', total.value.lossWinAmount) },
                betOrderStatus: { value: h('span', total.value.betOrderStatus) },
                betDate: { value: h('span', total.value.betDate) },
                settleDate: { value: h('span', total.value.settleDate) },
            },
        ];
    };

    //重置恢复初始化
    const _handleReset = () => {
        handleReset();
        range.value = [getToday().startTime, getToday().endTime];
        params.value.dateStart = getToday().startDate;
        params.value.dateEnd = getToday().endDate;
        dateType.value = 1;
    };

    //更修日期查询
    const dateType = ref(1);
    const setDataTime = (timeData: any, timestampData: any, type: number) => {
        dateType.value = type;
        params.value.dateStart = timeData[0];
        params.value.dateEnd = timeData[1];
        range.value = [];
        range.value[0] = timestampData[0];
        range.value[1] = timestampData[1];
        getData();
    };

    //初始化默认今日
    onMounted(() => {
        range.value = [getToday().startTime, getToday().endTime];
    });
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="t('member_account_')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.memberName" :placeholder="t('member_account_')" class="!w-160" />
            </n-form-item>
            <n-form-item :label="t('third-party_member')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.memberNameThird" :placeholder="t('third-party_member')" class="!w-160" />
            </n-form-item>
            <n-form-item :label="t('bet_number')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.betNo" :placeholder="t('bet_number')" class="!w-160" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('date')">
                <n-date-picker
                    v-model:value="range"
                    type="datetimerange"
                    :default-time="['00:00:00', '23:59:59']"
                    :start-placeholder="$t('start_date')"
                    :end-placeholder="$t('end_date')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <n-form-item :label="t('game')" label-placement="left" :show-feedback="false">
                <n-select v-model:value="params.gameId" :options="timeList" class="w-140" />
            </n-form-item>
            <n-form-item :label="t('status')" label-placement="left" :show-feedback="false">
                <n-select v-model:value="params.betOrderStatus" :options="timeList" class="w-140" />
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
        <n-space justify="space-between" class="mb-2">
            <CustomDate @setDataTime="setDataTime" :dataType="dateType" />
            <n-button-group>
                <n-button type="info" :loading="exportLoading" @click="handleExporttable($t('betting_records'))">
                    <template #icon>
                        <TheIcon icon="ant-design:export-outlined" :size="16" />
                    </template>
                    {{ $t('export') }}
                </n-button>
            </n-button-group>
        </n-space>

        <CustomdataTable :summary="summary" :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" />
    </CommonPage>
</template>
