<script setup lang="tsx">
    import { queryMerchantGameCode, queryThirdFundDetails } from '@/api';
    import { TheIcon } from '@/components/custom';
    import { useList } from '@/hooks';
    import { getToday } from '@/utils';
    import { DataTableColumns, DataTableCreateSummary, NButton } from 'naive-ui';

    const { t } = useI18n();
    const props = defineProps<{
        curItemdetail: any;
    }>();

    const params = ref({
        pageNum: 1,
        pageSize: 20,
        memberName: props.curItemdetail.memberAccount,
        venueCode: '', //场馆code(AG,JDB)
        dateStart: getToday().startDate,
        dateEnd: getToday().endDate,
    });

    const gameVenueOptions = ref<any[]>([]);

    const getGameList = async () => {
        gameVenueOptions.value = [];
        try {
            const { datas } = await queryMerchantGameCode();
            datas.forEach((item: any) => {
                gameVenueOptions.value.push({
                    label: item.gameVenueCode,
                    value: item.gameVenueCode,
                });
            });
            params.value.venueCode = gameVenueOptions.value.length && gameVenueOptions.value[0].value;
            getData();
        } catch (err) {
            console.error(err);
        }
    };

    const { dataList, total, tableLoading, pagination, handleQuery, handleReset, searchLoading, resetLoading, range, getData, handleupdateRange } =
        useList({
            params,
            queryMethod: queryThirdFundDetails,
            isInit: false,
            rangeOptions: ['dateStart', 'dateEnd'],
            totalKey: 'gameBetStatisticsVo',
        });

    const columns: DataTableColumns = [
        {
            title: t('member_account'),
            key: 'memberAccount',
            align: 'center',
            width: 140,
        },
        {
            title: t('third-party_member_account'),
            key: 'memberIdThird',
            align: 'center',
            width: 180,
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
            title: t('game_venue'),
            key: 'platformCode',
            align: 'center',
            width: 140,
        },

        {
            title: t('betting_amount'),
            key: 'betAmount',
            align: 'center',
        },
        {
            title: t('valid_betting'),
            key: 'effectiveBetAmount',
            align: 'center',
        },
        {
            title: t('member_win/loss'),
            key: 'lossWinAmount',
            align: 'center',
            render(row: any) {
                return (
                    <NButton text type={row.lossWinAmount > 0 ? 'success' : row.lossWinAmount < 0 ? 'error' : ''}>
                        {{
                            default: () => row.lossWinAmount,
                            icon: () => (
                                <TheIcon
                                    icon={
                                        row.lossWinAmount > 0
                                            ? 'ant-design:arrow-up-outlined'
                                            : row.lossWinAmount < 0
                                            ? 'ant-design:arrow-down-outlined'
                                            : ''
                                    }
                                />
                            ),
                        }}
                    </NButton>
                );
            },
        },
        {
            title: t('betting_content'),
            key: 'betContent',
            align: 'center',
            width: 140,
            ellipsis: {
                tooltip: true,
            },
        },
        {
            title: t('betting_time_'),
            key: 'betDate',
            align: 'center',
        },
        {
            title: t('settlement_time'),
            key: 'settleDate',
            align: 'center',
        },
    ];

    //总计
    const createSummary: DataTableCreateSummary = () => {
        return [
            {
                memberNameThird: { value: h('span', { style: { fontWeight: 'bold' } }, t('total_')) },
                betAmount: { value: h('span', { style: { fontWeight: 'bold' } }, total.value?.totalBetAmount ?? '-') },
                effectiveBetAmount: { value: h('span', { style: { fontWeight: 'bold' } }, total.value?.totalEffectiveBetAmount ?? '-') },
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

    const _handleupdateRange = (val: any) => {
        dateType.value = 0;
        handleupdateRange(val);
    };

    //初始化默认今日
    onMounted(() => {
        getGameList();
        range.value = [getToday().startTime, getToday().endTime];
    });
</script>
<template>
    <CommonPage class="cus-scroll-y wh-full flex-col">
        <n-space vertical class="mb-15">
            <n-space inline>
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('game_venue')">
                    <n-select v-model:value="params.venueCode" :options="gameVenueOptions" class="w-160!" />
                </n-form-item>
                <n-form-item :label="$t('time')" label-placement="left" :show-feedback="false">
                    <n-date-picker
                        v-model:value="range"
                        type="datetimerange"
                        :default-time="['00:00:00', '23:59:59']"
                        :start-placeholder="$t('start_date')"
                        :end-placeholder="$t('end_date')"
                        @update:formatted-value="_handleupdateRange" />
                </n-form-item>
                <n-button class="mr-2" type="success" @click="handleQuery" :loading="searchLoading">
                    <template #icon>
                        <TheIcon icon="ant-design:search-outlined" />
                    </template>
                    {{ $t('query') }}
                </n-button>
                <n-button @click="_handleReset" type="warning" :loading="resetLoading">
                    <template #icon>
                        <TheIcon icon="ant-design:reload-outlined" />
                    </template>
                    {{ $t('reset') }}
                </n-button>
            </n-space>
        </n-space>
        <n-space justify="space-between" class="mb-2">
            <CustomDate @setDataTime="setDataTime" :dataType="dateType" />
        </n-space>
        <CustomdataTable
            :summary="createSummary"
            summary-placement="bottom"
            :loading="tableLoading"
            :columns="columns"
            class="h-90%"
            :data="dataList"
            :pagination="pagination" />
    </CommonPage>
</template>
