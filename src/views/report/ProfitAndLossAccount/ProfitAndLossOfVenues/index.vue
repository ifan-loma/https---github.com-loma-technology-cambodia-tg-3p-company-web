<script lang="ts" setup>
    import { useList } from '@/hooks';
    import { postVenueProfitLossReport } from '@/api';
    const { t } = useI18n();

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
    } = useList<paramsType, responseType>({
        params,
        queryMethod: postVenueProfitLossReport,
        rangeOptions: ['dateStart', 'dateEnd'],
        totalKey: 'hello',
    });

    const columns = [
        {
            title: 'betCount',
            key: 'betCount',
            align: 'center',
        },
        {
            title: 'betTotalAmount',
            key: 'betTotalAmount',
            align: 'center',
        },
        {
            title: 'bettorNumber',
            key: 'bettorNumber',
            align: 'center',
        },
        {
            title: 'effectiveBetTotalAmount',
            key: 'effectiveBetTotalAmount',
            align: 'center',
        },
        {
            title: 'gameCategoryId',
            key: 'gameCategoryId',
            align: 'center',
        },
        {
            title: 'gameCategoryNameCn',
            key: 'gameCategoryNameCn',
            align: 'center',
        },
        {
            title: 'gameCategoryNameEn',
            key: 'gameCategoryNameEn',
            align: 'center',
        },
        {
            title: 'totalLossWinAmount',
            key: 'totalLossWinAmount',
            align: 'center',
        },
        {
            title: 'venueCode',
            key: 'venueCode',
            align: 'center',
        },
        {
            title: 'venueFee',
            key: 'venueFee',
            align: 'center',
        },
        {
            title: 'venueFeeLossAmount',
            key: 'venueFeeLossAmount',
            align: 'center',
        },
        {
            title: 'venueId',
            key: 'venueId',
            align: 'center',
        },
        {
            title: 'venueName',
            key: 'venueName',
            align: 'center',
        },
    ];

    const handleShowModal = () => {
        showModel.value = true;
    };
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('统计日期')" path="date" :show-feedback="false" label-placement="left">
                <n-date-picker class="w-320" v-model:value="range" type="datetimerange" clearable @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <!-- <n-form-item :label="$t('场馆类型')" path="type" :show-feedback="false" label-placement="left">
                <n-select v-model:value="params.type" class="w-180" :options="venueTypeOptions" />
            </n-form-item>
            <n-form-item :label="$t('场馆名称')" path="name" :show-feedback="false" label-placement="left">
                <n-select v-model:value="params.name" class="w-180" :options="venueNameOptions" />
            </n-form-item> -->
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
                    <n-button type="default" @click="handleExporttable('场馆.xlsx')" v-auth="'export'">
                        <template #icon>
                            <TheIcon icon="ant-design:export-outlined" :size="16" />
                        </template>
                        {{ $t('导出') }}
                    </n-button>
                </n-space>
            </n-form-item>
        </n-space>
        <CustomdataTable :columns="columns" :data="dataList" :loading="tableLoading" :pagination="pagination"></CustomdataTable>
        <!-- <Edit v-model:show="showModel" :curItemdetail="curItemdetail" /> -->
    </CommonPage>
</template>

<style lang="scss" scoped></style>
