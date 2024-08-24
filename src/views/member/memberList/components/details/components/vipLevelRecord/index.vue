<script setup lang="tsx">
    import { queryVipLevelRecord } from '@/api';
    import { useList } from '@/hooks';
    import { DataTableColumns, NButton } from 'naive-ui';

    const { t } = useI18n();
    const props = defineProps<{
        curItemdetail: any;
    }>();

    const params = ref({
        pageNum: 1,
        pageSize: 20,
        memberId: props.curItemdetail.memberId,
        type: '', //调整类型 up or down
        dateStart: '', //变化时间-开始 start time yyyy-MM-dd HH:mm:ss
        dateEnd: '', //变化时间-结束 end time yyyy-MM-dd HH:mm:ss
    });

    const { dataList, tableLoading, pagination, range, handleupdateRange, handleQuery, handleReset, resetLoading, searchLoading } = useList({
        params,
        queryMethod: queryVipLevelRecord,
        rangeOptions: ['dateStart', 'dateEnd'],
    });

    const TYPE = ref<any>({
        1: t('升级'),
        2: t('降级'),
    });

    const typeOptions = ref<any>([
        {
            label: t('全部'),
            value: '',
        },
        {
            label: t('升级'),
            value: 1,
        },
        {
            label: t('降级'),
            value: 2,
        },
    ]);

    const columns: DataTableColumns = [
        {
            title: t('类型'),
            key: 'type',
            align: 'center',
            render(row: any) {
                return (
                    <NButton text type={row.type === 1 ? 'success' : 'error'}>
                        {{ default: () => TYPE.value[row.type] }}
                    </NButton>
                );
            },
        },
        {
            title: t('累计存款'),
            key: 'cumulativeDeposits',
            align: 'center',
        },
        {
            title: t('累计流水'),
            key: 'cumulativeTurnover',
            align: 'center',
        },
        {
            title: t('调整前等级'),
            key: 'levelBefore',
            align: 'center',
        },
        {
            title: t('调整后等级'),
            key: 'levelAfter',
            align: 'center',
        },
        {
            title: t('变化时间'),
            key: 'date',
            align: 'center',
        },
    ];
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full flex-col">
        <n-space inline class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('类型')">
                <n-select v-model:value="params.type" :options="typeOptions" :placeholder="$t('类型')" clearable class="!w-160"></n-select>
            </n-form-item>
            <n-form-item :label="$t('变化时间')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="datetimerange"
                    :default-time="['00:00:00', '23:59:59']"
                    :start-placeholder="$t('开始日期')"
                    :end-placeholder="$t('结束日期')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <n-button type="success" @click="handleQuery" :loading="searchLoading" v-auth="'merchantList:query'">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" />
                </template>
                {{ $t('查询') }}
            </n-button>
            <n-button @click="handleReset" type="warning" :loading="resetLoading" v-auth="'merchantList:reset'">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" />
                </template>
                {{ $t('重置') }}
            </n-button>
        </n-space>
        <CustomdataTable :loading="tableLoading" :columns="columns" :pagination="pagination" :data="dataList" />
    </CommonPage>
</template>
