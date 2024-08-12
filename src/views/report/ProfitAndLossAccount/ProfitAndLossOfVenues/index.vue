<script lang="ts" setup>
    import { useList, useAllGameVenueList } from '@/hooks';
    import { postVenueProfitLossReport, exportVenueProfitLossReport } from '@/api';
    const { t } = useI18n();
    const { gameCategory, gameVenueList } = useAllGameVenueList();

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
        dateStart: '',
        dateEnd: '',
        venueId: null,
        gameCategoryId: null,
    });

    const {
        tableLoading,
        showModel,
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
            title: t('场馆名称'),
            key: 'venueName',
            align: 'center',
        },
        {
            title: t('场馆类型'),
            key: 'gameCategoryNameCn',
            align: 'center',
        },
        {
            title: t('注单量'),
            key: 'betCount',
            align: 'center',
        },
        {
            title: t('投注人数'),
            key: 'bettorNumber',
            align: 'center',
        },
        {
            title: t('投注金额'),
            key: 'betTotalAmount',
            align: 'center',
        },
        {
            title: t('有效投注'),
            key: 'effectiveBetTotalAmount',
            align: 'center',
        },
        {
            title: t('投注盈亏'),
            key: 'totalLossWinAmount',
            align: 'center',
        },
        {
            title: t('场馆费'),
            key: 'venueFeeLossAmount',
            align: 'center',
        },
    ];

    const summary = () => {
        return [
            {
                venueName: { value: [h('span', t('小计'))] },
                gameCategoryNameCn: { value: h('span', '-') },
                betCount: { value: h('span', subtotal.value.betCount) },
                bettorNumber: { value: h('span', subtotal.value.bettorNumber) },
                betTotalAmount: { value: h('span', subtotal.value.betTotalAmount) },
                effectiveBetTotalAmount: { value: h('span', subtotal.value.effectiveBetTotalAmount) },
                totalLossWinAmount: { value: h('span', subtotal.value.totalLossWinAmount) },
                venueFeeLossAmount: { value: h('span', subtotal.value.venueFeeLossAmount) },
            },
            {
                venueName: { value: [h('span', t('总计'))] },
                gameCategoryNameCn: { value: h('span', '-') },
                betCount: { value: h('span', total.value.betCount) },
                bettorNumber: { value: h('span', total.value.bettorNumber) },
                betTotalAmount: { value: h('span', total.value.betTotalAmount) },
                effectiveBetTotalAmount: { value: h('span', total.value.effectiveBetTotalAmount) },
                totalLossWinAmount: { value: h('span', total.value.totalLossWinAmount) },
                venueFeeLossAmount: { value: h('span', total.value.venueFeeLossAmount) },
            },
        ];
    };

    const handleShowModal = () => {
        showModel.value = true;
    };

    watch(
        () => params.value.gameCategoryId,
        () => {
            params.value.venueId = null;
        },
    );
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('统计日期')" path="date" :show-feedback="false" label-placement="left">
                <n-date-picker
                    :default-time="[undefined, '23:59:59']"
                    class="w-320"
                    v-model:value="range"
                    type="daterange"
                    clearable
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <n-form-item :label="$t('场馆类型')" path="type" :show-feedback="false" label-placement="left">
                <n-select v-model:value="params.gameCategoryId" class="w-180" :options="gameCategory" />
            </n-form-item>
            <n-form-item :label="$t('场馆名称')" path="name" :show-feedback="false" label-placement="left">
                <n-select
                    v-model:value="params.venueId"
                    class="w-180"
                    :options="_gameVenueList"
                    label-field="gameVenueNameCn"
                    value-field="gameVenueId" />
            </n-form-item>
            <n-form-item :show-feedback="false" label-placement="left">
                <n-space>
                    <n-button type="primary" :loading="searchLoading" @click="handleQuery" v-auth="'query'">
                        <template #icon>
                            <TheIcon icon="ant-design:search-outlined" :size="16" />
                        </template>
                        {{ $t('查询') }}
                    </n-button>
                    <n-button type="warning" :loading="resetLoading" @click="handleReset" v-auth="'query'">
                        <template #icon>
                            <TheIcon icon="ant-design:reload-outlined" :size="16" />
                        </template>
                        {{ $t('重置') }}
                    </n-button>
                    <n-button type="default" :loading="exportLoading" @click="handleExporttable($t('场馆盈亏') + '.xlsx')" v-auth="'export'">
                        <template #icon>
                            <TheIcon icon="ant-design:export-outlined" :size="16" />
                        </template>
                        {{ $t('导出') }}
                    </n-button>
                </n-space>
            </n-form-item>
        </n-space>
        <CustomdataTable :summary="summary" :columns="columns" :data="dataList" :loading="tableLoading" :pagination="pagination"></CustomdataTable>
        <!-- <Edit v-model:show="showModel" :curItemdetail="curItemdetail" /> -->
    </CommonPage>
</template>

<style lang="scss" scoped></style>
