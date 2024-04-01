<!--
 * @Author: your name
 * @Date: 2024-03-07 10:19:48
 * @LastEditors: your name
 * @LastEditTime: 2024-03-30 19:23:59
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\agentCenter\unlimitedAgents\withdrawalsManagement\VirtualCoinWithdrawal\index.vue
-->
<script lang="tsx" setup>
    import { postOperationLogs } from '@/api';
    import { TheIcon } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import { DataTableColumns, NSpace } from 'naive-ui';

    const { t } = useI18n();

    const params = ref<Request_API.operationLogParams>({
        pageNum: 1,
        pageSize: 20,
        userId: '',
        operationStartDate: '',
        operationEndDate: '',
    });

    const { range, tableLoading, handleReset, pagination, searchLoading, handleQuery, rowKey, resetLoading, handleupdateRange } = useList<
        Request_API.operationLogParams,
        Request_API.operationLogResult
    >({
        params,
        queryMethod: postOperationLogs,
        rangeOptions: ['operationStartDate', 'operationEndDate'],
    });

    const checkedrowkeys = ref<Array<number>>([]);

    const dataList = ref([
        {
            id: 1,
            operationPageName: '34324',
            operationType: '23423',
        },
        {
            id: 2,
            operationPageName: '34324',
            operationType: '23423',
        },
        {
            id: 3,
            operationPageName: '34324',
            operationType: '23423',
        },
        {
            id: 4,
            operationPageName: '34324',
            operationType: '23423',
        },
    ]);

    const createColumns = (): DataTableColumns<Request_API.operationLogResult> => {
        return [
            {
                align: 'center',
                type: 'selection',
                multiple: true,
            },
            {
                title: t('操作'),
                key: 'operationPageName',
                align: 'center',
            },
            {
                title: t('审核员'),
                key: 'operationType',
                align: 'center',
            },
            {
                title: t('订单号'),
                key: 'operationDescription',
                align: 'center',
            },
            {
                title: t('代理账号'),
                key: 'operated',
                align: 'center',
            },
            {
                title: t('上级'),
                key: 'operationTime',
                align: 'center',
            },
            {
                title: t('提现类型'),
                key: 'operationBefore',
                align: 'center',
            },
            {
                title: t('协议'),
                key: 'operationBefore',
                align: 'center',
            },
            {
                title: t('地址'),
                key: 'operationBefore',
                align: 'center',
            },
            {
                title: t('提款金额'),
                key: 'operationBefore',
                align: 'center',
            },
            {
                title: t('汇率'),
                key: 'operationBefore',
                align: 'center',
            },
            {
                title: t('换算后金额（USDT）'),
                key: 'operationBefore',
                align: 'center',
            },
            {
                title: t('申请时间'),
                key: 'operationBefore',
                align: 'center',
            },
            {
                title: t('审核状态'),
                key: 'operationBefore',
                align: 'center',
            },
            {
                title: t('提现备注'),
                key: 'operationBefore',
                align: 'center',
            },
        ];
    };
    const columns = createColumns();

    const status = ref(0);
    const statusList = [
        {
            label: t('全部'),
            value: 0,
        },
        {
            label: t('待认领'),
            value: 1,
        },
        {
            label: t('审核中'),
            value: 2,
        },
        {
            label: t('审核通过'),
            value: 3,
        },
        {
            label: t('审核拒绝'),
            value: 3,
        },
    ];
    const refreshTime = ref('');
    const timeOptions = ref([
        {
            label: t('不刷新'),
            value: '',
        },
        {
            label: t('30秒'),
            value: 1,
        },
        {
            label: t('60秒'),
            value: 2,
        },
        {
            label: t('90秒'),
            value: 3,
        },
    ]);
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('账号')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.userId" :placeholder="$t('请输入账号')" />
            </n-form-item>
            <n-form-item :label="$t('订单号')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.userId" :placeholder="$t('请输入订单号')" />
            </n-form-item>
            <n-form-item :label="$t('状态')" label-placement="left" :show-feedback="false">
                <n-select v-model:value="status" :options="statusList" class="w-160" />
            </n-form-item>
            <n-form-item :label="$t('申请时间')" label-placement="left" :show-feedback="false">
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
            <n-button @click="handleReset" type="warning" :loading="resetLoading">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('重置') }}
            </n-button>
        </n-space>
        <n-space class="mb-10" align="center">
            <span class="text-red-600">{{ $t('数据更新时间') }}：2019-01-01 12:00:59</span>
            <n-select v-model:value="refreshTime" :options="timeOptions" class="w-80" size="small" />
        </n-space>
        <CustomdataTable
            v-model:checked-row-keys="checkedrowkeys"
            fixedWidth
            :pagination="pagination"
            :single-line="false"
            :loading="tableLoading"
            :rowKey="rowKey"
            :columns="columns"
            :data="dataList"
            :remote="true" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
