<script lang="ts" setup>
    import { useList } from '@/hooks';
    import { NButton } from 'naive-ui';
    import { postMemberDailyProfitLossPage, exportMemberDailyProfitLossExport } from '@/api';
    const { t } = useI18n();

    interface paramsType {
        pageNum: number;
        pageSize: number;
        betDateStart: string;
        betDateEnd: string;
    }

    interface responseType {}

    const params = ref<paramsType>({
        pageNum: 1,
        pageSize: 20,
        betDateStart: '',
        betDateEnd: '',
    });

    const {
        tableLoading,
        searchLoading,
        range,
        subtotal,
        total,
        dataList,
        resetLoading,
        pagination,
        exportLoading,
        handleQuery,
        handleReset,
        handleExporttable,
        handleupdateRange,
    } = useList<paramsType, responseType>({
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
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('statistical_date')" path="date" label-placement="left" :show-feedback="false">
                <n-date-picker class="w-320" type="daterange" v-model:value="range" clearable @update:formatted-value="handleupdateRange" />
            </n-form-item>

            <n-form-item label-placement="left" :show-feedback="false">
                <n-space>
                    <n-button type="primary" :loading="searchLoading" @click="handleQuery" v-auth="'query'">
                        <template #icon>
                            <TheIcon icon="ant-design:search-outlined" :size="16" />
                        </template>
                        {{ $t('query') }}
                    </n-button>
                    <n-button type="warning" :loading="resetLoading" @click="handleReset" v-auth="'query'">
                        <template #icon>
                            <TheIcon icon="ant-design:reload-outlined" :size="16" />
                        </template>
                        {{ $t('reset') }}
                    </n-button>
                    <n-button type="default" :loading="exportLoading" @click="handleExporttable($t('daily_profit'))" v-auth="'export'">
                        <template #icon>
                            <TheIcon icon="ant-design:export-outlined" :size="16" />
                        </template>
                        {{ $t('export') }}
                    </n-button>
                </n-space>
            </n-form-item>
        </n-space>
        <CustomdataTable :summary="summary" :columns="columns" :data="dataList" :loading="tableLoading" :pagination="pagination"></CustomdataTable>
    </CommonPage>
</template>

<style lang="scss" scoped></style>
