<!--
 * @Author: your name
 * @Date: 2024-03-07 10:19:48
 * @LastEditors: your name
 * @LastEditTime: 2024-04-08 11:35:35
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\agentCenter\unlimitedAgents\withdrawalsManagement\WithdrawalsFromBankCards\index.vue
-->
<script lang="tsx" setup>
    import { queryFindAllFinancialWithdrawalDisbursement } from '@/api';
    import { TheIcon } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import { useUserStore } from '@/store';
    import { DataTableColumns, DialogReactive, NButton, NCheckbox, NSpace } from 'naive-ui';

    const { t } = useI18n();
    const router = useRouter();
    const userStore = useUserStore();

    const params = ref<Request_API.queryFindAllFinancialWithdrawalDisbursementParams>({
        pageNum: 1,
        pageSize: 20,
        userAccount: '', //会员账号
        orderId: '', //订单号
        accountType: 1, //1 银行卡提现 2 虚拟币提现 3 HUIONE提现 4 押金本金提现
        reviewStatus: '', //审核状态 5 待审核 2 审核通过 3 审核拒绝
        orderStatus: '', //订单状态
        lockOrderStatus: '', //锁单状态 1 未锁单 4 已锁单
        createStartDate: '', //申请开始时间
        createEndDate: '', //申请结束时间
    });

    const { range, tableLoading, handleReset, pagination, searchLoading, handleQuery, resetLoading, handleupdateRange, dataList, getData } = useList<
        Request_API.queryFindAllFinancialWithdrawalDisbursementParams,
        Request_API.queryFindAllFinancialWithdrawalDisbursementRes
    >({
        params,
        queryMethod: queryFindAllFinancialWithdrawalDisbursement,
        rangeOptions: ['createStartDate', 'createEndDate'],
    });

    const REVIEWSTATUS = reactive([
        {
            label: t('全部'),
            value: '',
        },
        {
            label: t('待审核'),
            value: 5,
        },
        {
            label: t('审核通过'),
            value: 2,
        },
        {
            label: t('审核拒绝'),
            value: 3,
        },
    ]);

    const ORDERSTATUS = reactive([
        {
            label: t('全部'),
            value: '',
        },
        {
            label: t('待出款'),
            value: 1,
        },
        {
            label: t('已出款'),
            value: 2,
        },
        {
            label: t('出款失败'),
            value: 3,
        },
    ]);

    const LOCKORDERSTATUS = reactive([
        {
            label: t('全部'),
            value: '',
        },
        {
            label: t('已锁单'),
            value: 4,
        },
        {
            label: t('未锁单'),
            value: 1,
        },
    ]);

    const TIMEOPTIONS = ref([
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

    const TRANSACTIONTYPE = reactive({
        1: t('银行卡提现'),
        2: t('虚拟币提现'),
        3: t('HUIONE提现'),
        4: t('押金本金提现'),
    });

    //锁单
    const handleLockedStatus = (row: Request_API.GetAllAgentOverflowListingRes) => {
        if (row.isLocked.toString() === '0') {
            const dialog = window.$dialog?.error({
                title: t('提示'),
                content: t('您确定要锁定该订单吗') + '?(' + t('锁定后，他人不能进行操作') + ')',
                positiveText: t('确定'),
                negativeText: t('取消'),
                maskClosable: false,
                onPositiveClick: async () => {
                    dialog.loading = true;
                    try {
                        // await updateAgentOverflowLocked({
                        //     params: {
                        //         id: Number(row.id),
                        //         isLocked: 1,
                        //         remark: '',
                        //     },
                        // });
                        getData();
                        window.$notification?.success({ title: t('操作成功'), duration: 1000 });
                    } finally {
                        dialog.loading = false;
                    }
                },
            }) as DialogReactive;
        } else {
            const dialog = window.$dialog?.success({
                title: t('提示'),
                content: t('确定要解锁该订单吗') + '?(' + t('解锁后，他人可操作该订单') + ')',
                positiveText: t('确定'),
                negativeText: t('取消'),
                maskClosable: false,
                onPositiveClick: async () => {
                    dialog.loading = true;
                    try {
                        // await updateAgentOverflowLocked({
                        //     params: {
                        //         id: Number(row.id),
                        //         isLocked: 0,
                        //         remark: '',
                        //     },
                        // });
                        getData();
                        window.$notification?.success({ title: t('操作成功'), duration: 1000 });
                    } finally {
                        dialog.loading = false;
                    }
                },
            }) as DialogReactive;
        }
    };

    const createColumns = (): DataTableColumns<Request_API.queryFindAllFinancialWithdrawalDisbursementRes> => {
        return [
            {
                title: t('锁单'),
                key: 'lockOrderStatus',
                align: 'center',
                width: 60,
                fixed: 'left',
                render(row: any) {
                    return (
                        <NSpace justify="center">
                            {row.reviewStatus === 1 ? (
                                <NCheckbox checked={!!row.lockOrderStatus} onUpdateChecked={() => handleLockedStatus(row)} />
                            ) : null}
                        </NSpace>
                    );
                },
            },
            {
                title: t('操作'),
                key: 'operate',
                align: 'center',
                fixed: 'left',
                width: 160,
                render(row: any) {
                    return (
                        <NSpace justify="center">
                            {row.reviewStatus === 1 ? (
                                <NButton
                                    text
                                    type={row.lockOrderStatus ? (row.lockedBy === userStore.username ? 'info' : 'default') : 'info'}
                                    onClick={() =>
                                        router.push(
                                            `../unlimitedAgents/memberAuditDetails?type=${
                                                row.lockOrderStatus ? (row.lockedBy === userStore.username ? 'audit' : 'details') : 'details'
                                            }&id=${row.agentId}`,
                                        )
                                    }>
                                    {{
                                        default: () =>
                                            row.lockOrderStatus ? (row.lockedBy === userStore.username ? t('审核') : t('他人已锁单')) : t('查看详情'),
                                        icon: () =>
                                            row.isLocked ? (
                                                row.lockedBy === userStore.username ? (
                                                    <TheIcon icon="ant-design:audit-outlined" />
                                                ) : (
                                                    <TheIcon icon="ant-design:lock-outlined" />
                                                )
                                            ) : (
                                                <TheIcon icon="ant-design:container-outlined" />
                                            ),
                                    }}
                                </NButton>
                            ) : (
                                <NButton
                                    text
                                    type="info"
                                    onClick={() => router.push(`../unlimitedAgents/memberAuditDetails?type=details&id=${row.agentId}`)}>
                                    {{
                                        default: () => t('查看详情'),
                                        icon: () => <TheIcon icon="ant-design:container-outlined" />,
                                    }}
                                </NButton>
                            )}
                        </NSpace>
                    );
                },
            },
            {
                title: t('审核员'),
                key: 'approveBy',
                align: 'center',
                width: 160,
            },
            {
                title: t('订单号'),
                key: 'orderId',
                align: 'center',
                width: 180,
                resizable: true,
                ellipsis: {
                    tooltip: true,
                },
            },
            {
                title: t('代理账号'),
                key: 'userAccount',
                align: 'center',
                minWidth: 180,
                resizable: true,
                ellipsis: {
                    tooltip: true,
                },
            },
            {
                title: t('上级'),
                key: 'superiorAgent',
                align: 'center',
                minWidth: 140,
            },
            {
                title: t('提现类型'),
                key: 'transactionType',
                align: 'center',
                width: 140,
                resizable: true,
                render(row: any) {
                    return TRANSACTIONTYPE[row.transactionType];
                },
                ellipsis: {
                    tooltip: true,
                },
            },
            {
                title: t('银行名称'),
                key: 'bankName',
                align: 'center',
                width: 160,
                resizable: true,
                ellipsis: {
                    tooltip: true,
                },
            },
            {
                title: t('名字'),
                key: 'userName',
                align: 'center',
                width: 160,
            },
            {
                title: t('卡号'),
                key: 'bankCardNumber',
                width: 180,
                align: 'center',
                resizable: true,
                ellipsis: {
                    tooltip: true,
                },
            },
            {
                title: t('提款金额'),
                key: 'withdrawalAmount',
                align: 'center',
                width: 170,
            },
            {
                title: t('申请时间'),
                key: 'createdTime',
                align: 'center',
                width: 170,
            },
            {
                title: t('审核状态'),
                key: 'reviewStatus',
                align: 'center',
                width: 170,
                render(row: any) {
                    return (REVIEWSTATUS[row.reviewStatus] as any) ?? '-';
                },
            },
            {
                title: t('订单状态'),
                key: 'orderStatus',
                align: 'center',
                width: 170,
                render(row: any) {
                    return (ORDERSTATUS[row.orderStatus] as any) ?? '-';
                },
            },
            {
                title: t('提现备注'),
                key: 'clientRemarks',
                align: 'center',
                resizable: true,
                width: 170,
                ellipsis: {
                    tooltip: true,
                },
            },
        ];
    };
    const columns = createColumns();

    const refreshTime = ref('');
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('账号')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.userAccount" :placeholder="$t('请输入账号')" />
            </n-form-item>
            <n-form-item :label="$t('订单号')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.orderId" :placeholder="$t('请输入订单号')" />
            </n-form-item>
            <n-form-item :label="$t('审核状态')" label-placement="left" :show-feedback="false">
                <n-select v-model:value="params.reviewStatus" :options="REVIEWSTATUS" class="w-160" />
            </n-form-item>
            <n-form-item :label="$t('订单状态')" label-placement="left" :show-feedback="false">
                <n-select v-model:value="params.orderStatus" :options="ORDERSTATUS" class="w-160" />
            </n-form-item>
            <n-form-item :label="$t('锁单状态')" label-placement="left" :show-feedback="false">
                <n-select v-model:value="params.lockOrderStatus" :options="LOCKORDERSTATUS" class="w-160" />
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
            <n-select v-model:value="refreshTime" :options="TIMEOPTIONS" class="w-80" size="small" />
        </n-space>
        <CustomdataTable
            fixedWidth
            :pagination="pagination"
            :single-line="false"
            :loading="tableLoading"
            :columns="columns"
            :data="dataList"
            :remote="true" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
