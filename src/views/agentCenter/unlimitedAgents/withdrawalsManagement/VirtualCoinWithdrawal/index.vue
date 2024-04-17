<!--
 * @Author: your name
 * @Date: 2024-03-07 10:19:48
 * @LastEditors: your name
 * @LastEditTime: 2024-04-17 16:15:47
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\agentCenter\unlimitedAgents\withdrawalsManagement\VirtualCoinWithdrawal\index.vue
-->
<script lang="tsx" setup>
    import { queryFindAllFinancialWithdrawalDisbursement, updateAgentWithdrawalLock } from '@/api';
    import { TheIcon } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import { useUserStore } from '@/store';
    import { DataTableColumns, DialogReactive, NButton, NCheckbox, NGradientText, NSpace } from 'naive-ui';
    import { DetailsModel } from './component';
    import usePermission from '@/hooks/usePermission';

    const { hasPermission } = usePermission();

    const { t } = useI18n();
    const userStore = useUserStore();
    const detailsModelShow = ref(false);
    const id = ref(0);
    const auditStatus = ref('');

    const params = ref<Request_API.queryFindAllFinancialWithdrawalDisbursementParams>({
        pageNum: 1,
        pageSize: 20,
        userAccount: '', //会员账号
        orderId: '', //订单号
        accountType: 2, //1 银行提现 2 虚拟币 3 汇旺支付 4 本金提现
        auditStatus: 6, //审核状态 1 待审核 2 审核通过 3 审核拒绝 6 全部
        orderStatus: 6, //订单状态 1 待出款2 已出款 3 出款失败 6 全部
        lockOrderStatus: 6, //锁单状态 0 未锁单 1 已锁单 6 全部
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

    const auditStatusOption = reactive([
        {
            label: t('全部'),
            value: 6,
        },
        {
            label: t('待审核'),
            value: 1,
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
    const REVIEWSTATUS = {
        1: t('待审核'),
        2: t('审核通过'),
        3: t('审核拒绝'),
    };
    const COLORTYPE = reactive({
        1: 'info',
        2: 'success',
        3: 'error',
    });

    const orderStatusOption = reactive([
        {
            label: t('全部'),
            value: 6,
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

    const ORDERSTATUS = {
        1: t('待出款'),
        2: t('已出款'),
        3: t('出款失败'),
    };

    const LOCKORDERSTATUS = reactive([
        {
            label: t('全部'),
            value: 6,
        },
        {
            label: t('未锁单'),
            value: 0,
        },
        {
            label: t('已锁单'),
            value: 1,
        },
    ]);

    const TRANSACTIONTYPE = reactive({
        1: t('银行卡提现'),
        2: t('虚拟币提现'),
        3: t('HUIONE提现'),
        4: t('押金本金提现'),
    });

    //锁单
    const handleLockedStatus = (row: Request_API.queryFindAllFinancialWithdrawalDisbursementRes) => {
        if (!hasPermission('lock')) {
            window.$notification?.warning({ title: t('您没有权限。'), duration: 1500 });
            return;
        }
        if (row.lockStatus.toString() === '0') {
            const dialog = window.$dialog?.error({
                title: t('提示'),
                content: t('您确定要锁定该订单吗') + '?(' + t('锁定后，他人不能进行操作') + ')',
                positiveText: t('确定'),
                negativeText: t('取消'),
                maskClosable: false,
                onPositiveClick: async () => {
                    dialog.loading = true;
                    try {
                        await updateAgentWithdrawalLock({
                            params: {
                                id: Number(row.id),
                                lockStatus: 1,
                                remark: '',
                            },
                        });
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
                        await updateAgentWithdrawalLock({
                            params: {
                                id: Number(row.id),
                                lockStatus: 0,
                                remark: '',
                            },
                        });
                        getData();
                        window.$notification?.success({ title: t('操作成功'), duration: 1000 });
                    } finally {
                        dialog.loading = false;
                    }
                },
            }) as DialogReactive;
        }
    };

    const createColumns = (): DataTableColumns<any> => {
        return [
            {
                title: t('锁单'),
                key: 'lockStatus',
                align: 'center',
                width: 60,
                fixed: 'left',
                render(row: any) {
                    return (
                        <NSpace justify="center">
                            {row.auditStatus === 1 ? (
                                <NCheckbox
                                    checked={!!row.lockStatus}
                                    disabled={row.lockStatus ? (row.lockBy === userStore.username ? false : true) : false}
                                    onUpdateChecked={() => handleLockedStatus(row)}
                                />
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
                            {row.lockStatus === 1 ? (
                                <NButton
                                    text
                                    type={row.lockStatus ? (row.lockBy === userStore.username ? 'primary' : 'default') : 'primary'}
                                    onClick={() => {
                                        detailsModelShow.value = true;
                                        auditStatus.value = row.lockStatus ? (row.lockBy === userStore.username ? 'audit' : 'details') : 'details';
                                        id.value = row.id;
                                    }}
                                    v-auth={'audit'}>
                                    {{
                                        default: () =>
                                            row.lockStatus ? (row.lockBy === userStore.username ? t('审核') : t('他人锁单')) : t('查看详情'),
                                        icon: () =>
                                            row.lockStatus ? (
                                                row.lockBy === userStore.username ? (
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
                                    type="primary"
                                    onClick={() => {
                                        detailsModelShow.value = true;
                                        auditStatus.value = row.lockStatus ? (row.lockBy === userStore.username ? 'audit' : 'details') : 'details';
                                        id.value = row.id;
                                    }}
                                    v-auth={'detail'}>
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
                width: 120,
            },
            {
                title: t('订单号'),
                key: 'orderId',
                align: 'center',
                width: 160,
                resizable: true,
                ellipsis: {
                    tooltip: true,
                },
            },
            {
                title: t('代理账号'),
                key: 'userAccount',
                align: 'center',
                minWidth: 120,
                resizable: true,
                ellipsis: {
                    tooltip: true,
                },
            },
            {
                title: t('上级'),
                key: 'superiorAgent',
                align: 'center',
                width: 120,
            },
            {
                title: t('提现类型'),
                key: 'accountType',
                align: 'center',
                width: 140,
                resizable: true,
                render(row: any) {
                    return TRANSACTIONTYPE[row.accountType];
                },
            },
            {
                title: t('协议'),
                key: 'protocol',
                align: 'center',
                width: 120,
                resizable: true,
                ellipsis: {
                    tooltip: true,
                },
            },
            {
                title: t('地址'),
                key: 'walletAddress',
                align: 'center',
                width: 120,
            },
            {
                title: t('提款金额'),
                key: 'withdrawalAmount',
                align: 'center',
                width: 170,
            },
            {
                title: t('汇率'),
                key: 'exchangeRate',
                align: 'center',
                width: 170,
            },
            {
                title: t('换算后金额'),
                key: 'actualWithdrawalAmount',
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
                key: 'auditStatus',
                align: 'center',
                width: 170,
                render(row: any) {
                    return (
                        <NSpace vertical justify="center">
                            <NGradientText text type={COLORTYPE[row.auditStatus]}>
                                {REVIEWSTATUS[row.auditStatus]}
                            </NGradientText>
                        </NSpace>
                    );
                },
            },
            {
                title: t('订单状态'),
                key: 'orderStatus',
                align: 'center',
                width: 170,
                render(row: any) {
                    return (
                        <NSpace vertical justify="center">
                            <NGradientText text type={COLORTYPE[row.orderStatus]}>
                                {ORDERSTATUS[row.orderStatus]}
                            </NGradientText>
                        </NSpace>
                    );
                },
            },
            {
                title: t('提现备注'),
                key: 'withdrawalRemark',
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
    const closeDrawer = () => {
        detailsModelShow.value = false;
    };
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10" id="drawerTarget">
            <n-form-item :label="$t('账号')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.userAccount" :placeholder="$t('请输入账号')" />
            </n-form-item>
            <n-form-item :label="$t('订单号')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.orderId" :placeholder="$t('请输入订单号')" />
            </n-form-item>
            <n-form-item :label="$t('审核状态')" label-placement="left" :show-feedback="false">
                <n-select v-model:value="params.auditStatus" :options="auditStatusOption" class="w-160" />
            </n-form-item>
            <n-form-item :label="$t('订单状态')" label-placement="left" :show-feedback="false">
                <n-select v-model:value="params.orderStatus" :options="orderStatusOption" class="w-160" />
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
            <n-button type="primary" @click="handleQuery" :loading="searchLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('查询') }}
            </n-button>
            <n-button @click="handleReset" type="warning" :loading="resetLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('重置') }}
            </n-button>
        </n-space>
        <!-- <n-space class="mb-10" align="center">
            <span class="text-red-600">{{ $t('数据更新时间') }}：2019-01-01 12:00:59</span>
            <n-select v-model:value="refreshTime" :options="TIMEOPTIONS" class="w-80" size="small" />
        </n-space> -->
        <CustomdataTable fixedWidth :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" />
        <DetailsModel :detailsModelShow="detailsModelShow" @closeDrawer="closeDrawer" :id="id" :auditStatus="auditStatus" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
