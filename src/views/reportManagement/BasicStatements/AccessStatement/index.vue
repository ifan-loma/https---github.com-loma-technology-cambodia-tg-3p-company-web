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
            title: t('存款人数'),
            key: 'type',
            align: 'center',
        },
        {
            title: t('存款次数'),
            key: 'volume',
            align: 'center',
        },
        {
            title: t('存款总额'),
            key: 'name',
            align: 'center',
        },
        {
            title: t('取款人数'),
            key: 'name',
            align: 'center',
        },
        {
            title: t('大额取款人数'),
            key: 'name',
            align: 'center',
        },
        {
            title: t('取款次数'),
            key: 'name',
            align: 'center',
        },
        {
            title: t('大额取款次'),
            key: 'name',
            align: 'center',
        },
        {
            title: t('大额取款金额'),
            key: 'name',
            align: 'center',
        },
        {
            title: t('取款总额'),
            key: 'name',
            align: 'center',
        },
        {
            title: t('存取差'),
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
                    <n-button type="primary" :loading="searchLoading" @click="handleQuery">
                        <template #icon>
                            <TheIcon icon="ant-design:search-outlined" :size="16" />
                        </template>
                        {{ $t('查询') }}
                    </n-button>
                    <n-button type="warning" :loading="resetLoading" @click="handleReset">
                        <template #icon>
                            <TheIcon icon="ant-design:reload-outlined" :size="16" />
                        </template>
                        {{ $t('重置') }}
                    </n-button>
                    <n-button type="default" @click="handleExporttable('场馆.xlsx')">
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
