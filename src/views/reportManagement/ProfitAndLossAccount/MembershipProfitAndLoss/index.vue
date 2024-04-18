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
            title: t('会员账号'),
            key: 'name',
            align: 'center',
            render(row: any) {
                return [
                    h(
                        NButton,
                        {
                            text: true,
                            type: 'primary',
                            onClick: () => viewdetail(row.name),
                        },
                        { default: () => row.name },
                    ),
                ];
            },
        },
        {
            title: t('VIP等级'),
            key: 'type',
            align: 'center',
        },
        {
            title: t('账号状态'),
            key: 'volume',
            align: 'center',
        },
        {
            title: t('注单量'),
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
            title: t('投注盈亏'),
            key: 'name',
            align: 'center',
        },
        {
            title: t('返水金额'),
            key: 'name',
            align: 'center',
        },
        {
            title: t('其他调整'),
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
        <n-space class="mb-10" :model="params" label-placement="left" inline>
            <n-form-item :label="$t('统计日期')" path="date" label-placement="left" :show-feedback="false">
                <n-date-picker class="w-320" v-model:value="params.date" type="daterange" clearable />
            </n-form-item>
            <n-form-item :label="$t('注单量')" label-placement="left" :show-feedback="false">
                <div class="items-center flex">
                    <n-input v-model:value="params.min" class="!w-160" />
                    <span class="px-4">-</span>
                    <n-input v-model:value="params.max" class="!w-160" />
                </div>
            </n-form-item>
            <n-form-item :label="$t('投注盈亏')" label-placement="left" :show-feedback="false">
                <div class="items-center flex">
                    <n-input v-model:value="params.min" class="!w-160" />
                    <span class="px-4">-</span>
                    <n-input v-model:value="params.max" class="!w-160" />
                </div>
            </n-form-item>
            <n-form-item :label="$t('会员账号')" path="type" label-placement="left" :show-feedback="false">
                <n-select v-model:value="params.type" class="w-180" :options="venueTypeOptions" />
            </n-form-item>
            <n-form-item :label="$t('投注金额')" label-placement="left" :show-feedback="false">
                <div class="items-center flex">
                    <n-input v-model:value="params.min" class="!w-160" />
                    <span class="px-4">-</span>
                    <n-input v-model:value="params.max" class="!w-160" />
                </div>
            </n-form-item>
            <n-form-item :label="$t('净盈亏')" label-placement="left" :show-feedback="false">
                <div class="items-center flex">
                    <n-input v-model:value="params.min" class="!w-160" />
                    <span class="px-4">-</span>
                    <n-input v-model:value="params.max" class="!w-160" />
                </div>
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
