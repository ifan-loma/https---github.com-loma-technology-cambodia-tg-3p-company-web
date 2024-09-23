<script lang="tsx" setup>
    import { exportBetRecordReportExport, postBetRecordPage, queryGameVenueCode } from '@/api';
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
    });

    const statusOption = ref([
        {
            label: t('all'),
            value: '',
        },
        {
            label: t('settled'),
            value: 0,
        },
        {
            label: t('unsettled'),
            value: 1,
        },
        {
            label: t('cancelled'),
            value: 2,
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
            title: t('phone_number'),
            key: 'memberPhone',
            align: 'center',
            width: 140,
        },
        {
            title: t('third-party_member'),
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
        },
        {
            title: t('status'),
            key: 'state',
            align: 'center',
            width: 120,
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
                memberId: {
                    value: [
                        h(
                            'span',
                            {
                                style: {
                                    height: '80px',
                                    color: '#ed1324',
                                    fontWeight: 'bold',
                                    fontSize: '16px',
                                },
                            },
                            t('total_'),
                        ),
                    ],
                },
                betAmount: {
                    value: h(
                        'span',
                        {
                            style: {
                                color: total.value.totalBetAmount > 0 ? '#ed1324' : 'green',
                                fontWeight: 'bold',
                                fontSize: '16px',
                            },
                        },
                        total.value.totalBetAmount,
                    ),
                },
                effectiveBetAmount: {
                    value: h(
                        'span',
                        {
                            style: {
                                color: total.value.totalEffectiveBetAmount > 0 ? '#ed1324' : 'green',
                                fontWeight: 'bold',
                                fontSize: '16px',
                            },
                        },
                        total.value.totalEffectiveBetAmount,
                    ),
                },
                lossWinAmount: {
                    value: h(
                        'span',
                        {
                            style: {
                                color: total.value.totalLossWinAmount > 0 ? '#ed1324' : 'green',
                                fontWeight: 'bold',
                                fontSize: '16px',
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
            const { datas } = await queryGameVenueCode();
            gameVenueList.value = datas;
            params.value.venueCode = datas && datas[0].gameVenueCode;
        } catch (err) {
            console.error(err);
        }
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
            <n-form-item :label="t('third-party_member')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.memberNameThird" :placeholder="t('third-party_member')" class="!w-160" />
            </n-form-item>
            <n-form-item :label="t('bet_number')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.betNo" :placeholder="t('bet_number')" class="!w-160" />
            </n-form-item>
            <n-form-item :label="t('venue_name')" label-placement="left" :show-feedback="false">
                <n-select
                    v-model:value="params.venueCode"
                    label-field="gameVenueCode"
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
