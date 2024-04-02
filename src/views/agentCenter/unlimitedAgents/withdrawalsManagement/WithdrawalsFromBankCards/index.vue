<!--
 * @Author: your name
 * @Date: 2024-03-07 10:19:48
 * @LastEditors: your name
 * @LastEditTime: 2024-04-01 16:11:31
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\agentCenter\unlimitedAgents\withdrawalsManagement\WithdrawalsFromBankCards\index.vue
-->
<script lang="tsx" setup>
    import { queryFindAllFinancialWithdrawalDisbursement } from '@/api';
    import { TheIcon } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import { DataTableColumns, NSpace } from 'naive-ui';

    const { t } = useI18n();

    const params = ref<Request_API.queryFindAllFinancialWithdrawalDisbursementParams>({
        pageNum: 1,
        pageSize: 20,
        accountType: 1, //1:银行卡提现 2 虚拟币提现 3 HUIONE 4 押金本金提现
        userAccount: '', //账号
        orderId: '', //订单号
        status: '', //审核状态
        createStartDate: '', //申请开始时间
        createEndDate: '', //申请结束时间
    });

    const { range, tableLoading, handleReset, pagination, searchLoading, handleQuery, rowKey, resetLoading, handleupdateRange, dataList } = useList<
        Request_API.queryFindAllFinancialWithdrawalDisbursementParams,
        Request_API.queryFindAllFinancialWithdrawalDisbursementRes
    >({
        params,
        queryMethod: queryFindAllFinancialWithdrawalDisbursement,
        rangeOptions: ['createStartDate', 'createEndDate'],
    });

    const checkedrowkeys = ref<Array<number | string>>([4, 2]);
    const STATUSLIST = ref({
        1: t('待审核'),
        2: t('审核成功'),
        3: t('审核拒绝'),
        4: t('他人已锁定'),
        5: t('一审审核'),
        6: t('他人已锁定'),
    });

    const createColumns = (): DataTableColumns<Request_API.queryFindAllFinancialWithdrawalDisbursementRes> => {
        return [
            {
                align: 'center',
                type: 'selection',
                fixed: 'left',
            },
            {
                title: t('操作'),
                key: 'operationPageName',
                align: 'center',
                fixed: 'left',
            },
            {
                title: t('审核员'),
                key: 'approveBy',
                align: 'center',
            },
            {
                title: t('订单号'),
                key: 'orderId',
                align: 'center',
            },
            {
                title: t('代理账号'),
                key: 'userAccount',
                align: 'center',
            },
            {
                title: t('上级'),
                key: 'superiorAgent',
                align: 'center',
            },
            {
                title: t('提现类型'),
                key: 'transactionType',
                align: 'center',
            },
            {
                title: t('银行名称'),
                key: 'bankName',
                align: 'center',
            },
            {
                title: t('名字'),
                key: 'userName',
                align: 'center',
            },
            {
                title: t('卡号'),
                key: 'bankCardNumber',
                align: 'center',
            },
            {
                title: t('提款金额'),
                key: 'withdrawalAmount',
                align: 'center',
            },
            {
                title: t('申请时间'),
                key: 'createdTime',
                align: 'center',
            },
            {
                title: t('审核状态'),
                key: 'status',
                align: 'center',
                render(row: any) {
                    return STATUSLIST[row.status];
                },
            },
            {
                title: t('提现备注'),
                key: 'clientRemarks',
                align: 'center',
            },
        ];
    };
    const columns = createColumns();

    const statusList = [
        {
            label: t('全部'),
            value: '',
        },
        {
            label: t('待审核'),
            value: 1,
        },
        {
            label: t('审核成功'),
            value: 2,
        },
        {
            label: t('审核拒绝'),
            value: 3,
        },
        {
            label: t('他人已锁定'),
            value: 4,
        },
        {
            label: t('一审审核'),
            value: 5,
        },
        {
            label: t('他人已锁定'),
            value: 6,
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
            <n-form-item :label="$t('审核状态')" label-placement="left" :show-feedback="false">
                <n-select v-model:value="params.status" :options="statusList" class="w-160" />
            </n-form-item>
            <n-form-item :label="$t('订单状态')" label-placement="left" :show-feedback="false">
                <n-select v-model:value="params.status" :options="statusList" class="w-160" />
            </n-form-item>
            <n-form-item :label="$t('锁单状态')" label-placement="left" :show-feedback="false">
                <n-select v-model:value="params.status" :options="statusList" class="w-160" />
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
