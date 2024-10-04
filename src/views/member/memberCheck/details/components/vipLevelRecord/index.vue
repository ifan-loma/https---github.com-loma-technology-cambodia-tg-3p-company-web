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
        changeType: '', //调整类型 up or down
        startTime: '', //变化时间-开始 start time yyyy-MM-dd HH:mm:ss
        endTime: '', //变化时间-结束 end time yyyy-MM-dd HH:mm:ss
    });

    const { dataList, tableLoading, pagination, range, handleupdateRange, handleQuery, handleReset, resetLoading, searchLoading } = useList({
        params,
        queryMethod: queryVipLevelRecord,
        rangeOptions: ['startTime', 'endTime'],
    });

    const CHANGETYPE = ref<any>({
        true: t('upgrade'),
        false: t('downgrade'),
    });

    const typeOptions = ref<any>([
        {
            label: t('all'),
            value: '',
        },
        {
            label: t('upgrade'),
            value: 1,
        },
        {
            label: t('downgrade'),
            value: 0,
        },
    ]);

    const columns: DataTableColumns = [
        {
            title: t('type'),
            key: 'changeType',
            align: 'center',
            render(row: any) {
                return (
                    <NButton text type={row.changeType === 1 ? 'success' : 'error'}>
                        {{ default: () => CHANGETYPE.value[row.changeType] }}
                    </NButton>
                );
            },
        },
        {
            title: t('cumulative_deposit'),
            key: 'totalDeposits',
            align: 'center',
        },
        {
            title: t('cumulative_turnover'),
            key: 'totalTransactions',
            align: 'center',
        },
        {
            title: t('level_before'),
            key: 'levelBeforeChange',
            align: 'center',
        },
        {
            title: t('level_after'),
            key: 'levelAfterChange',
            align: 'center',
        },
        {
            title: t('change_time_'),
            key: 'createdTime',
            align: 'center',
        },
    ];
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full flex-col">
        <n-space inline class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('type')">
                <n-select v-model:value="params.changeType" :options="typeOptions" :placeholder="$t('type')" clearable class="!w-160"></n-select>
            </n-form-item>
            <n-form-item :label="$t('change_time_')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="datetimerange"
                    :default-time="['00:00:00', '23:59:59']"
                    :start-placeholder="$t('start_date')"
                    :end-placeholder="$t('end_date')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <n-button type="success" @click="handleQuery" :loading="searchLoading" v-auth="'merchantList:query'">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" />
                </template>
                {{ $t('query') }}
            </n-button>
            <n-button @click="handleReset" type="warning" :loading="resetLoading" v-auth="'merchantList:reset'">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" />
                </template>
                {{ $t('reset') }}
            </n-button>
        </n-space>
        <CustomdataTable :loading="tableLoading" :columns="columns" :pagination="pagination" :data="dataList" />
    </CommonPage>
</template>
