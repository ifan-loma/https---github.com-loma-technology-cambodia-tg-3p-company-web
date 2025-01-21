<script lang="tsx" setup>
    import { exportBetRecordReportExport, postBetRecordPage, queryMerchantGameCode } from '@/api';
    import { TheIcon } from '@/components/custom';
    import { useList } from '@/hooks';
    import { getToday } from '@/utils';
    import { NButton, type DataTableColumns } from 'naive-ui';

    defineOptions({
        name: 'BettingRecords',
    });

    const { t } = useI18n();

    const params = ref<any>({
        pageNum: 1,
        pageSize: 20,
        memberName: '', //会员账号
        memberNameThird: '', //	第三方会员账号
        betNo: '', //注单号
        venueCode: '', //场馆code
        betOrderStatus: '', //注单状态 0:已取消,1未结算,2已结算
        searchDateType: 1, //1-下注时间 2-结算时间
        dateStart: getToday().startDate,
        dateEnd: getToday().endDate,
    });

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
        isInit: false,
    });

    const statusOption = ref([
        {
            label: t('all'),
            value: '',
        },
        {
            label: t('settled'),
            value: 2,
        },
        {
            label: t('unsettled'),
            value: 1,
        },
        {
            label: t('cancelled'),
            value: 0,
        },
    ]);

    const dateTypeOption = ref([
        {
            label: t('betting_time'),
            value: 1,
        },
        {
            label: t('settlement_time'),
            value: 2,
        },
    ]);

    const columns: DataTableColumns = [
        {
            title: t('member_account'),
            key: 'memberAccount',
            align: 'center',
            fixed: 'left',
            width: 140,
        },
        {
            title: t('third-party_member_account'),
            key: 'memberIdThird',
            align: 'center',
            width: 160,
            ellipsis: {
                tooltip: true,
            },
        },
        {
            title: t('bet_number'),
            key: 'betNo',
            align: 'center',
            width: 160,
            ellipsis: {
                tooltip: true,
            },
        },
        {
            title: t('game'),
            key: 'gameName',
            align: 'center',
            width: 120,
        },
        {
            title: t('venue_name'),
            key: 'platformCode',
            align: 'center',
            width: 120,
        },
        {
            title: t('betting_content'),
            key: 'betContent',
            align: 'center',
            width: 160,
            ellipsis: {
                tooltip: true,
            },
        },
        {
            title: t('Lottery_Results'),
            key: 'result',
            align: 'center',
            width: 200,
        },
        {
            title: t('bet_amount'),
            key: 'betAmount',
            align: 'center',
            width: 140,
        },
        {
            title: t('valid_bet_'),
            key: 'effectiveBetAmount',
            align: 'center',
            width: 140,
        },
        {
            title: t('win/loss'),
            key: 'lossWinAmount',
            align: 'center',
            width: 140,
            render(row: any) {
                return (
                    <NButton text type={Number(row.lossWinAmount) > 0 ? 'success' : Number(row.lossWinAmount) < 0 ? 'error' : ''}>
                        {{
                            default: () => row.lossWinAmount,
                            icon: () =>
                                Number(row.lossWinAmount) !== 0 ? (
                                    <TheIcon
                                        icon={Number(row.lossWinAmount) > 0 ? 'ant-design:arrow-up-outlined' : 'ant-design:arrow-down-outlined'}
                                    />
                                ) : undefined,
                        }}
                    </NButton>
                );
            },
        },
        {
            title: t('status'),
            key: 'state',
            align: 'center',
            width: 120,
            render(row: any) {
                return row.state.toString() === '1'
                    ? t('unsettled')
                    : row.state.toString() === '2'
                    ? t('settled')
                    : row.state.toString() === '3'
                    ? t('others')
                    : t('cancelled');
            },
        },
        {
            title: t('betting_time'),
            key: 'betDate',
            align: 'center',
            width: 170,
        },
        {
            title: t('settlement_time'),
            key: 'settleDate',
            align: 'center',
            width: 170,
        },
    ];

    const summary = () => {
        return [
            {
                memberAccount: { value: [h('span', t('total_'))] },
                betAmount: { value: h('span', total.value.totalBetAmount) },
                effectiveBetAmount: { value: h('span', total.value.totalEffectiveBetAmount) },
                lossWinAmount: {
                    value: h(
                        'span',
                        {
                            style: {
                                color: Number(total.value.totalLossWinAmount) > 0 ? 'green' : Number(total.value.totalLossWinAmount) < 0 ? 'red' : '',
                                fontWeight: 'bold',
                            },
                        },
                        total.value.totalLossWinAmount,
                    ),
                },
            },
        ];
    };

    //重置恢复初始化
    const _handleReset = () => {
        handleReset();
        params.value.venueCode = gameVenueList.value && gameVenueList.value[0].gameVenueCode;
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

    const gameVenueList = ref<any[]>([]);
    const getGameVenueCodeList = async () => {
        try {
            const { datas } = await queryMerchantGameCode();
            //params.value.venueCode = datas && datas[0].gameVenueCode;
            datas &&
                datas.forEach((item: any) => {
                    gameVenueList.value.push({
                        gameVenueCode: item.gameVenueCode,
                        gameVenueName: item.gameVenueCode,
                    });
                });

            gameVenueList.value.unshift({
                gameVenueCode: '',
                gameVenueName: t('all'),
            });
            getData();
        } catch (err) {
            console.error(err);
        }
    };

    const _handleupdateRange = (val: any) => {
        dateType.value = 0;
        handleupdateRange(val);
    };

    //初始化默认今日
    onMounted(() => {
        range.value = [getToday().startTime, getToday().endTime];
        getGameVenueCodeList();
    });
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-10 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="t('member_account')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.memberName" :placeholder="t('member_account')" class="!w-160" />
            </n-form-item>
            <n-form-item :label="t('third-party_member_account')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.memberNameThird" :placeholder="t('third-party_member_account')" class="!w-160" />
            </n-form-item>
            <n-form-item :label="t('bet_number')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.betNo" :placeholder="t('bet_number')" class="!w-160" />
            </n-form-item>
            <n-form-item :label="t('venue_name')" label-placement="left" :show-feedback="false">
                <n-select
                    v-model:value="params.venueCode"
                    label-field="gameVenueName"
                    value-field="gameVenueCode"
                    :options="gameVenueList"
                    class="w-160" />
            </n-form-item>
            <n-form-item :label="t('bet_status')" label-placement="left" :show-feedback="false">
                <n-select v-model:value="params.betOrderStatus" :options="statusOption" class="w-160" />
            </n-form-item>
            <n-form-item :label="t('DateType')" label-placement="left" :show-feedback="false">
                <n-select v-model:value="params.searchDateType" :options="dateTypeOption" class="w-160" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('date')">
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
            <n-button-group>
                <n-button type="primary" :loading="exportLoading" @click="handleExporttable($t('betting_records'))">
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
