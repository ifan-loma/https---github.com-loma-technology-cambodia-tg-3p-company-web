<script lang="tsx" setup>
    import { postOperationLogs } from '@/api';
    import { useList } from '@/hooks';
    import { getToday } from '@/utils';
    import { type DataTableColumns } from 'naive-ui';

    const { t } = useI18n();

    interface paramsType {
        agentAccount: string;
        accountChangeType: string | number;
        operationStartDate: string;
        operationEndDate: string;
    }
    const params = ref<paramsType>({
        agentAccount: '', //代理账号
        accountChangeType: '', //账变类型
        operationStartDate: getToday().startDate,
        operationEndDate: getToday().endDate,
    });
    const dataType = ref('today');

    const ACCOUNTCHANGETYPE = [
        {
            label: t('全部'),
            value: '',
        },
    ];

    const { range, dataList, tableLoading, searchLoading, resetLoading, pagination, handleQuery, handleupdateRange, handleReset, getData, rowKey } =
        useList<paramsType, Request_API.operationLogResult>({
            params,
            queryMethod: postOperationLogs,
            rangeOptions: ['operationStartDate', 'operationEndDate'],
        });

    const checkedrowkeys = ref<Array<number>>([]);

    const columns: DataTableColumns<Request_API.operationLogResult> = [
        {
            type: 'selection',
            align: 'center',
        },
        {
            title: t('订单号'),
            key: 'operationPageName',
            align: 'center',
        },
        {
            title: t('代理账号'),
            key: 'operationType',
            align: 'center',
        },
        {
            title: t('月份'),
            key: 'operationDescription',
            align: 'center',
        },
        {
            title: t('应发放日期'),
            key: 'operated',
            align: 'center',
        },
        {
            title: t('活跃会员数'),
            key: 'operationTime',
            align: 'center',
            sortOrder: false,
            sorter: 'default',
        },
        {
            title: t('会员输赢'),
            key: 'operationBefore',
            align: 'center',
            sortOrder: false,
            sorter: 'default',
        },
        {
            title: t('发放福利'),
            key: 'operationAfter',
            align: 'center',
            sortOrder: false,
            sorter: 'default',
        },
        {
            title: t('充值成功金额'),
            key: 'remark',
            align: 'center',
            sortOrder: false,
            sorter: 'default',
        },
        {
            title: t('提现成功金额'),
            key: 'remark',
            align: 'center',
            sortOrder: false,
            sorter: 'default',
        },
        {
            title: t('代理实际盈亏'),
            key: 'remark',
            align: 'center',
            sortOrder: false,
            sorter: 'default',
        },
        {
            title: t('佣金比例'),
            key: 'remark',
            align: 'center',
        },
        {
            title: t('佣金'),
            key: 'remark',
            align: 'center',
        },
        {
            title: t('押金本金'),
            key: 'remark',
            align: 'center',
            sortOrder: false,
            sorter: 'default',
        },
        {
            title: t('状态'),
            key: 'remark',
            align: 'center',
        },
        {
            title: t('发放时间'),
            key: 'remark',
            align: 'center',
        },
        {
            title: t('操作'),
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

    //批量发放
    const issueInBatchesHandle = () => {
        if (!checkedrowkeys.value.length) {
            window.$message?.error(t('请选择要操作的数据'), { duration: 1000 });
            return;
        }
    };
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('代理账号')" label-placement="left" :show-feedback="false">
                <n-input v-model:vlaue="params.agentAccount" :placeholder="$t('请输入代理账号')" />
            </n-form-item>
            <n-form-item :label="$t('账变类型')" label-placement="left" :show-feedback="false">
                <n-select :placeholder="$t('请选择账变类型')" v-model:value="params.accountChangeType" :options="ACCOUNTCHANGETYPE" class="w-160" />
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
        <n-space inline class="mb-10">
            <n-button type="info" @click="issueInBatchesHandle">
                <template #icon>
                    <TheIcon icon="ant-design:delivered-procedure-outlined" :size="16" />
                </template>
                {{ $t('批量发放') }}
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
