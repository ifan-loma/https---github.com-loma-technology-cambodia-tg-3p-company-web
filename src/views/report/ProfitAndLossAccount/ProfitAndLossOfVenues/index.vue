<script lang="tsx" setup>
    import { exportVenueProfitLossReport, postVenueProfitLossReport } from '@/api';
    import { useAllGameVenueList, useList } from '@/hooks';
    import { getToday } from '@/utils';
    defineOptions({
        name: 'MembershipProfitAndLoss',
    });

    const { t } = useI18n();
    const { gameVenueList } = useAllGameVenueList();

    interface paramsType {
        pageNum: number;
        pageSize: number;
        venueId: number;
        gameCategoryId: number;
        dateStart: string;
        dateEnd: string;
        merchantId: number;
    }

    interface responseType {}

    const params = ref<any>({
        pageNum: 1,
        pageSize: 20,
        venueId: null,
        gameCategoryId: null,
        dateStart: getToday().startDate,
        dateEnd: getToday().endDate,
    });

    const {
        tableLoading,
        getData,
        searchLoading,
        range,
        resetLoading,
        pagination,
        dataList,
        handleQuery,
        handleReset,
        handleExporttable,
        handleupdateRange,
        subtotal,
        total,
        exportLoading,
    } = useList<paramsType, responseType>({
        params,
        queryMethod: postVenueProfitLossReport,
        rangeOptions: ['dateStart', 'dateEnd'],
        subtotalKey: 'companyVenueWinCurrentVo',
        totalKey: 'companyVenueWinManyVo',
        exportMethod: exportVenueProfitLossReport,
    });

    const _gameVenueList = computed(() => {
        return gameVenueList.value.filter(item => item.gameCategoryId == params.value.gameCategoryId);
    });

    const columns = [
        {
            title: t('venue_name'),
            key: 'venueName',
            align: 'center',
        },
        {
            title: t('venue_type'),
            key: 'gameCategoryNameCn',
            align: 'center',
        },
        {
            title: t('bet_slip'),
            key: 'betCount',
            align: 'center',
        },
        {
            title: t('number_of_bettors'),
            key: 'bettorNumber',
            align: 'center',
        },
        {
            title: t('betting_amount'),
            key: 'betTotalAmount',
            align: 'center',
        },
        {
            title: t('valid_bet'),
            key: 'effectiveBetTotalAmount',
            align: 'center',
        },
        {
            title: t('betting_profit'),
            key: 'totalLossWinAmount',
            align: 'center',
            render(row: any) {
                return (
                    <NButton text type={row.totalLossWinAmount > 0 ? 'success' : 'error'}>
                        {{
                            default: () => row.totalLossWinAmount,
                            icon: () => (
                                <TheIcon icon={row.totalLossWinAmount > 0 ? 'ant-design:arrow-up-outlined' : 'ant-design:arrow-down-outlined'} />
                            ),
                        }}
                    </NButton>
                );
            },
        },
        {
            title: t('venue_fee'),
            key: 'venueFeeLossAmount',
            align: 'center',
        },
    ];

    const summary = () => {
        return [
            {
                venueName: { value: [h('span', t('subtotal'))] },
                gameCategoryNameCn: { value: h('span', '-') },
                betCount: { value: h('span', subtotal.value.betCount) },
                bettorNumber: { value: h('span', subtotal.value.bettorNumber) },
                betTotalAmount: { value: h('span', subtotal.value.betTotalAmount) },
                effectiveBetTotalAmount: { value: h('span', subtotal.value.effectiveBetTotalAmount) },
                totalLossWinAmount: {
                    value: h(
                        'span',
                        {
                            style: {
                                color: Number(total.value.totalLossWinAmount) > 0 ? 'green' : '#ed1324',
                                fontWeight: 'bold',
                            },
                        },
                        total.value.totalLossWinAmount,
                    ),
                },
                venueFeeLossAmount: { value: h('span', subtotal.value.venueFeeLossAmount) },
            },
            {
                venueName: { value: [h('span', t('total_'))] },
                gameCategoryNameCn: { value: h('span', '-') },
                betCount: { value: h('span', total.value.betCount) },
                bettorNumber: { value: h('span', total.value.bettorNumber) },
                betTotalAmount: { value: h('span', total.value.betTotalAmount) },
                effectiveBetTotalAmount: { value: h('span', total.value.effectiveBetTotalAmount) },
                totalLossWinAmount: {
                    value: h(
                        'span',
                        {
                            style: {
                                color: Number(total.value.totalLossWinAmount) > 0 ? 'green' : '#ed1324',
                                fontWeight: 'bold',
                            },
                        },
                        total.value.totalLossWinAmount,
                    ),
                },
                venueFeeLossAmount: { value: h('span', total.value.venueFeeLossAmount) },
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
    <CommonPage class="cus-scroll-y wh-full p-10 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('statistical_date')" path="date" :show-feedback="false" label-placement="left">
                <n-date-picker
                    v-model:value="range"
                    type="datetimerange"
                    :default-time="['00:00:00', '23:59:59']"
                    :start-placeholder="$t('start_date')"
                    :end-placeholder="$t('end_date')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <n-form-item :label="$t('venue_name')" path="name" :show-feedback="false" label-placement="left">
                <n-select
                    v-model:value="params.venueId"
                    class="w-180"
                    :options="_gameVenueList"
                    label-field="gameVenueNameCn"
                    value-field="gameVenueId" />
            </n-form-item>
            <n-form-item :show-feedback="false" label-placement="left">
                <n-space>
                    <n-button type="primary" :loading="searchLoading" @click="handleQuery">
                        <template #icon>
                            <TheIcon icon="ant-design:search-outlined" :size="16" />
                        </template>
                        {{ $t('query') }}
                    </n-button>
                    <n-button type="warning" :loading="resetLoading" @click="_handleReset">
                        <template #icon>
                            <TheIcon icon="ant-design:reload-outlined" :size="16" />
                        </template>
                        {{ $t('reset') }}
                    </n-button>
                </n-space>
            </n-form-item>
        </n-space>
        <n-space justify="space-between" class="mb-2">
            <CustomDate @setDataTime="setDataTime" :dataType="dateType" />
            <n-button-group>
                <n-button type="info" :loading="exportLoading" @click="handleExporttable($t('venue_profit'))">
                    <template #icon>
                        <TheIcon icon="ant-design:export-outlined" :size="16" />
                    </template>
                    {{ $t('export') }}
                </n-button>
            </n-button-group>
        </n-space>
        <CustomdataTable :summary="summary" :columns="columns" :data="dataList" :loading="tableLoading" :pagination="pagination"></CustomdataTable>
    </CommonPage>
</template>
