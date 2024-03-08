<script lang="tsx" setup>
    import { postOperationLogs } from '@/api';
    import { useList } from '@/hooks';
    import { getToday } from '@/utils';
    import { type DataTableColumns } from 'naive-ui';

    const { t } = useI18n();

    const params = ref<Request_API.operationLogParams>({
        pageNum: 1,
        pageSize: 20,
        userId: '',
        account: '', //代理账号
        operationStartDate: getToday().startDate,
        operationEndDate: getToday().endDate,
    });
    const dataType = ref('today');

    const timeList = ['全部', 'admin', '财务'].map(v => ({
        label: v,
        value: v,
    }));

    const timeIndex = ref('全部');

    const { range, dataList, tableLoading, searchLoading, resetLoading, pagination, handleQuery, handleupdateRange, handleReset, getData } = useList<
        Request_API.operationLogParams,
        Request_API.operationLogResult
    >({
        params,
        queryMethod: postOperationLogs,
        rangeOptions: ['operationStartDate', 'operationEndDate'],
    });

    const columns: DataTableColumns<Request_API.operationLogResult> = [
        {
            title: t('代理账号'),
            key: 'operationPageName',
            align: 'center',
        },
        {
            title: t('上级'),
            key: 'operationType',
            align: 'center',
        },
        {
            title: t('代理层级'),
            key: 'operationDescription',
            align: 'center',
        },
        {
            title: t('订单号'),
            key: 'operated',
            align: 'center',
        },
        {
            title: t('佣金账变类型/押金账变类型'),
            key: 'operationTime',
            align: 'center',
        },
        {
            title: t('账变前金额'),
            key: 'operationBefore',
            align: 'center',
        },
        {
            title: t('账变金额'),
            key: 'operationAfter',
            align: 'center',
        },
        {
            title: t('账变后金额'),
            key: 'remark',
            align: 'center',
        },
        {
            title: t('账变时间'),
            key: 'remark',
            align: 'center',
        },
        {
            title: t('操作人'),
            key: 'remark',
            align: 'center',
        },
        {
            title: t('操作时间'),
            key: 'remark',
            align: 'center',
        },
        {
            title: t('备注'),
            key: 'remark',
            align: 'center',
        },
    ];

    const _handleReset = () => {
        handleReset;
        initRange();
        dataType.value = 'today';
    };

    const initRange = () => {
        range.value = [getToday().startTime, getToday().endTime];
    };

    initRange();
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('代理账号')" label-placement="left" :show-feedback="false">
                <n-input v-model:vlaue="params.account" :placeholder="$t('请输入代理账号')" />
            </n-form-item>
            <n-form-item :label="$t('账变类型')" label-placement="left" :show-feedback="false">
                <n-select :placeholder="$t('请选择账变类型')" v-model:value="timeIndex" :options="timeList" class="w-160" />
            </n-form-item>
            <n-form-item :label="$t('账变时间')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="daterange"
                    :start-placeholder="$t('开始日期')"
                    :end-placeholder="$t('结束日期')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <n-button type="primary" @click="handleQuery" :loading="searchLoading">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('查询') }}
            </n-button>
            <n-button @click="_handleReset" type="warning" :loading="resetLoading">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('重置') }}
            </n-button>
        </n-space>
        <CustomdataTable :pagination="pagination" :single-line="false" :loading="tableLoading" :columns="columns" :data="dataList" :remote="true" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
