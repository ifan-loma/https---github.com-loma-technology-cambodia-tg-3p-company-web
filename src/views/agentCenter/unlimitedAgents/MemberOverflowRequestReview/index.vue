<script lang="tsx" setup>
    import { postOperationLogs } from '@/api';
    import { useList, useClipboard } from '@/hooks';
    import { getToday } from '@/utils';
    import { type DataTableColumns, NSpace, NButton } from 'naive-ui';

    const { t } = useI18n();

    const { copy } = useClipboard();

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

    const { range, tableLoading, searchLoading, resetLoading, pagination, handleQuery, handleupdateRange, handleReset, getData, rowKey } = useList<
        Request_API.operationLogParams,
        Request_API.operationLogResult
    >({
        params,
        queryMethod: postOperationLogs,
        rangeOptions: ['operationStartDate', 'operationEndDate'],
    });

    const checkedrowkeys = ref<Array<number>>([]);

    const dataList = [
        {
            userName: 'admin',
            time: '2024-01-12 12:25:06',
            applyAgency: '31242348237489',
            overflowAccount: '165456456512',
        },
    ];

    const createColumns = (): DataTableColumns<Request_API.operationLogResult> => {
        return [
            {
                type: 'selection',
                align: 'center',
            },
            {
                title: t('操作'),
                key: 'operationPageName',
                align: 'center',
                render() {
                    return (
                        <NSpace vertical justify="center">
                            <NTag type="info" bordered={false} size="small">
                                {t('一审通过')}
                            </NTag>
                        </NSpace>
                    );
                },
            },
            {
                title: t('审核单号'),
                key: 'operationType',
                align: 'center',
            },
            {
                title: t('申请代理'),
                key: 'applyAgency',
                align: 'center',
                render(rowData: any) {
                    return (
                        <div class="flex">
                            <div class="flex-1 f-c-c">{rowData.applyAgency}</div>
                            <n-button quaternary circle type="info" onClick={() => copy(rowData.applyAgency)}>
                                {{
                                    icon: () => <TheIcon icon="ant-design:copy-outlined" size={20}></TheIcon>,
                                }}
                            </n-button>
                        </div>
                    );
                },
            },
            {
                title: t('溢出账号'),
                key: 'overflowAccount',
                align: 'center',
                render(rowData: any) {
                    return (
                        <div class="flex">
                            <div class="flex-1 f-c-c">{rowData.overflowAccount}</div>
                            <n-button quaternary circle type="info" onClick={() => copy(rowData.overflowAccount)}>
                                {{
                                    icon: () => <TheIcon icon="ant-design:copy-outlined" size={20}></TheIcon>,
                                }}
                            </n-button>
                        </div>
                    );
                },
            },
            {
                title: t('申请时间'),
                key: 'operationTime',
                align: 'center',
                sortOrder: false,
                sorter: 'default',
                width: '170px',
            },
            {
                title: t('申请信息'),
                key: 'operationBefore',
                align: 'center',
            },
            {
                title: t('审核状态'),
                key: 'operationAfter',
                align: 'center',
                render() {
                    return (
                        <NSpace vertical justify="center">
                            <NTag type="success" bordered={false} size="small">
                                {t('审核通过')}
                            </NTag>
                        </NSpace>
                    );
                },
            },
            {
                title: () => {
                    return (
                        <NSpace vertical justify="center">
                            <NButton text text-color="black">
                                {t('一审审核人')}
                            </NButton>
                            <NButton text text-color="black">
                                {t('一审完成时间')}
                            </NButton>
                        </NSpace>
                    );
                },
                key: 'remark',
                align: 'center',
                width: '200px',
                render(rowData: any) {
                    return (
                        <NSpace vertical justify="center">
                            <NButton text text-color="black">
                                {rowData.userName}
                            </NButton>
                            <NButton text text-color="black">
                                {rowData.time}
                            </NButton>
                        </NSpace>
                    );
                },
            },
        ];
    };

    const columns = createColumns();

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
            <n-form-item :label="$t('申请时间')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="daterange"
                    :start-placeholder="$t('开始日期')"
                    :end-placeholder="$t('结束日期')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <n-form-item :label="$t('一审完成时间')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="daterange"
                    :start-placeholder="$t('开始日期')"
                    :end-placeholder="$t('结束日期')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <n-form-item :label="$t('代理账号')" label-placement="left" :show-feedback="false">
                <n-input v-model:vlaue="params.account" :placeholder="$t('请输入代理账号')" />
            </n-form-item>
            <n-form-item :label="$t('审核单号')" label-placement="left" :show-feedback="false">
                <n-input v-model:vlaue="params.account" :placeholder="$t('请输入审核单号')" />
            </n-form-item>
            <n-form-item :label="$t('审核操作')" label-placement="left" :show-feedback="false">
                <n-select :placeholder="$t('请选择审核操作')" v-model:value="timeIndex" :options="timeList" class="w-160" />
            </n-form-item>
            <n-form-item :label="$t('审核状态')" label-placement="left" :show-feedback="false">
                <n-select :placeholder="$t('请选择审核状态')" v-model:value="timeIndex" :options="timeList" class="w-160" />
            </n-form-item>
            <n-form-item :label="$t('申请人')" label-placement="left" :show-feedback="false">
                <n-input v-model:vlaue="params.account" :placeholder="$t('请输入申请人')" />
            </n-form-item>
            <n-form-item :label="$t('一审人')" label-placement="left" :show-feedback="false">
                <n-input v-model:vlaue="params.account" :placeholder="$t('请输入一审人')" />
            </n-form-item>
            <n-form-item :label="$t('锁单状态')" label-placement="left" :show-feedback="false">
                <n-select :placeholder="$t('请选择锁单状态')" v-model:value="timeIndex" :options="timeList" class="w-160" />
            </n-form-item>
            <n-form-item :label="$t('溢出账号')" label-placement="left" :show-feedback="false">
                <n-input v-model:vlaue="params.account" :placeholder="$t('请输入溢出账号')" />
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
        <CustomdataTable
            v-model:checked-row-keys="checkedrowkeys"
            :rowKey="rowKey"
            :pagination="pagination"
            :single-line="false"
            :loading="tableLoading"
            :columns="columns"
            :data="dataList"
            :remote="true" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
