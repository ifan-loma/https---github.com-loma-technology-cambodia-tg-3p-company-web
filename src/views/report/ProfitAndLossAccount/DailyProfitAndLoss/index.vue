<script lang="ts" setup>
    import { exportMemberDailyProfitLossExport, postMemberDailyProfitLossPage } from '@/api';
    import { useList } from '@/hooks';
    import { getToday } from '@/utils';
    import { NButton } from 'naive-ui';
    const { t } = useI18n();

    const params = ref({
        pageNum: 1,
        pageSize: 20,
        betDateStart: getToday().startDate,
        betDateEnd: getToday().endDate,
    });

    const {
        tableLoading,
        searchLoading,
        range,
        subtotal,
        total,
        getData,
        dataList,
        resetLoading,
        pagination,
        exportLoading,
        handleQuery,
        handleReset,
        handleExporttable,
        handleupdateRange,
    } = useList({
        params,
        queryMethod: postMemberDailyProfitLossPage,
        rangeOptions: ['betDateStart', 'betDateEnd'],
        totalKey: 'memberDailyProfitLossTotalVo',
        subtotalKey: 'memberDailyProfitLossCurrentVo',
        exportMethod: exportMemberDailyProfitLossExport,
    });

    const columns = [
        {
            title: t('date'),
            key: 'dateTimeDay',
            align: 'center',
        },
        {
            title: t('total_discounts'),
            key: 'betAmount',
            align: 'center',
        },
        {
            title: t('total_rebate'),
            key: 'backAmount',
            align: 'center',
        },
        {
            title: t('other_adjustments'),
            key: 'betCount',
            align: 'center',
        },
        {
            title: t('number_of_bettors'),
            key: 'betEffectiveAmount',
            align: 'center',
        },
        {
            title: t('betting_volume'),
            key: 'betVolume',
            align: 'center',
        },
        {
            title: t('betting_amount'),
            key: 'betWinLossAmount',
            align: 'center',
        },
        {
            title: t('valid_bet'),
            key: 'discountAmount',
            align: 'center',
        },
        {
            title: t('net_profit'),
            key: 'otherAmount',
            align: 'center',
        },
    ];

    const summary = () => {
        return [
            {
                dateTimeDay: { value: [h('span', t('subtotal'))] },
                betAmount: { value: h('span', subtotal.value.betAmount) },
                backAmount: { value: h('span', subtotal.value.backAmount) },
                betCount: { value: h('span', subtotal.value.betCount) },
                betEffectiveAmount: { value: h('span', subtotal.value.betEffectiveAmount) },
                betVolume: { value: h('span', subtotal.value.betVolume) },
                betWinLossAmount: { value: h('span', subtotal.value.betWinLossAmount) },
                discountAmount: { value: h('span', subtotal.value.discountAmount) },
                otherAmount: { value: h('span', subtotal.value.otherAmount) },
            },
            {
                dateTimeDay: { value: [h('span', t('total_'))] },
                betAmount: { value: h('span', total.value.betAmount) },
                backAmount: { value: h('span', total.value.backAmount) },
                betCount: { value: h('span', total.value.betCount) },
                betEffectiveAmount: { value: h('span', total.value.betEffectiveAmount) },
                betVolume: { value: h('span', total.value.betVolume) },
                betWinLossAmount: { value: h('span', total.value.betWinLossAmount) },
                discountAmount: { value: h('span', total.value.discountAmount) },
                otherAmount: { value: h('span', total.value.otherAmount) },
            },
        ];
    };

    //重置恢复初始化
    const _handleReset = () => {
        handleReset();
        range.value = [getToday().startTime, getToday().endTime];
        params.value.betDateStart = getToday().startDate;
        params.value.betDateEnd = getToday().endDate;
        dateType.value = 1;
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

    //初始化默认今日
    onMounted(() => {
        range.value = [getToday().startTime, getToday().endTime];
    });
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('date')" path="date" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="datetimerange"
                    :default-time="['00:00:00', '23:59:59']"
                    :start-placeholder="$t('start_date')"
                    :end-placeholder="$t('end_date')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false">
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
                <n-button type="info" :loading="exportLoading" @click="handleExporttable($t('daily_profit'))">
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

<style lang="scss" scoped></style>
