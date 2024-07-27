<script lang="ts" setup>
    import { useList } from '@/hooks';
    import { NButton } from 'naive-ui';
    import { postOperationLogs } from '~/src/api';
    const { t } = useI18n();

    interface paramsType {
        date: null;
        type: number;
        name: string;
        min: string;
        max: string;
    }

    interface responseType {}

    const params = ref<paramsType>({
        date: null,
        type: 0,
        name: '',
        min: '',
        max: '',
    });

    const venueTypeOptions = [];

    const { tableLoading, searchLoading, resetLoading, pagination, handleQuery, handleReset, handleExporttable } = useList<paramsType, responseType>({
        params,
        queryMethod: postOperationLogs,
    });

    const columns = [
        {
            title: t('日期'),
            key: 'name',
            align: 'center',
        },
        {
            title: t('总优惠'),
            key: 'type',
            align: 'center',
        },
        {
            title: t('总返水'),
            key: 'volume',
            align: 'center',
        },
        {
            title: t('其他调整'),
            key: 'name',
            align: 'center',
        },
        {
            title: t('投注人数'),
            key: 'name',
            align: 'center',
        },
        {
            title: t('投注量'),
            key: 'name',
            align: 'center',
        },
        {
            title: t('投注金额'),
            key: 'name',
            align: 'center',
        },
        {
            title: t('有效投注'),
            key: 'name',
            align: 'center',
        },
        {
            title: t('净盈亏'),
            key: 'name',
            align: 'center',
        },
    ];

    const tableData = [
        {
            name: 'kk体育',
            type: '体育',
            volume: '1000000',
        },
    ];

    const viewdetail = (row: any) => {
        console.log(row);
    };
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('日期')" path="date" label-placement="left" :show-feedback="false">
                <n-date-picker class="w-320" v-model:value="params.date" type="daterange" clearable />
            </n-form-item>

            <n-form-item label-placement="left" :show-feedback="false">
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

        <CustomdataTable :columns="columns" :data="tableData" :loading="tableLoading" :pagination="pagination"></CustomdataTable>
    </CommonPage>
</template>

<style lang="scss" scoped></style>
