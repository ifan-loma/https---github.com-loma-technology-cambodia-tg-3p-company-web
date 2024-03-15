<script lang="tsx" setup>
    import { type DataTableColumns, type DialogReactive, NButton, NSpace, NSwitch } from 'naive-ui';
    import { TheIcon, IconButton } from '@/components/custom/index';
    import { addEditModal } from './components';
    import { postfindBlackListIps, deleteIp } from '@/api';
    import { useList } from '@/hooks';

    const { t } = useI18n();

    const params = ref<Request_API.ReceivingBankSearchParams>({
        pageNum: 1,
        pageSize: 20,
        bankName: '',
        cardNumber: '',
        cardHolderName: '',
        uses: '',
        startTime: '',
        endTime: '',
    });

    // const STATUS = [
    //     { value: '', label: t('全部') },
    //     { value: 1, label: t('启用') },
    //     { value: 0, label: t('禁用') },
    // ];

    const USES = [
        { value: '', label: t('全部') },
        { value: 0, label: t('收款') },
        { value: 1, label: t('出款') },
    ];

    // const COLLECTION_STATUS = [
    //     { value: 0, label: t('正常') },
    //     { value: 1, label: t('只收不付') },
    //     { value: 2, label: t('冻结') },
    //     { value: 3, label: t('暂停收款') },
    // ];

    const {
        range,
        showModel,
        dataList,
        tableLoading,
        searchLoading,
        resetLoading,
        pagination,
        curItemdetail,
        handleMap,
        handleQuery,
        handleReset,
        handleShowModal,
        handleupdateRange,
        getData,
    } = useList<Request_API.ReceivingBankSearchParams, Request_API.Bank>({
        params,
        queryMethod: postfindBlackListIps,
        handleOptions: [
            {
                event: 'delete',
                asyncFunction: deleteIp,
                text: '确定删除该银行',
                successText: '操作成功',
            },
        ],
        rangeOptions: ['startTime', 'endTime'],
    });

    const handleStatus = (row: Request_API.Bank) => {
        // if (!hasPermission('edit')) {
        //     window.$message?.warning(t('您没有权限'));
        //     return;
        // }
        console.log('status', row.status);
        if (row.status) {
            const dialog = window.$dialog?.error({
                title: t('提示'),
                content: t('禁用后，该银行不可使用(维护状态)'),
                positiveText: t('确定'),
                negativeText: t('取消'),
                onPositiveClick: async () => {
                    dialog.loading = true;
                    try {
                        // await putMerchantupdateStatus({ params: { merchantId: row.id, status: Boolean(!row.status) } });
                        getData();
                        window.$notification?.success({ title: t('操作成功'), duration: 1000 });
                    } finally {
                        dialog.loading = false;
                        // row.loading = false;
                    }
                },
            }) as DialogReactive;
        } else {
            const dialog = window.$dialog?.success({
                title: t('提示'),
                content: t('确定要启用该银行吗') + '?',
                positiveText: t('确定'),
                negativeText: t('取消'),
                onPositiveClick: async () => {
                    dialog.loading = true;
                    try {
                        // await putMerchantupdateStatus({ params: { merchantId: row.id, status: Boolean(!row.status) } });
                        getData();
                        window.$notification?.success({ title: t('操作成功'), duration: 1000 });
                    } finally {
                        dialog.loading = false;
                        // row.loading = false;
                    }
                },
            }) as DialogReactive;
        }
    };

    const columns: DataTableColumns<Request_API.Bank> = [
        {
            title: t('排序'),
            key: 'sort',
            align: 'center',
            width: 50,
            fixed: 'left',
        },
        {
            title: t('银行名称'),
            key: 'bankName',
            align: 'center',
            width: 100,
            fixed: 'left',
        },
        {
            title: t('持卡人姓名'),
            key: 'cardHolderName',
            align: 'center',
            width: 100,
            fixed: 'left',
        },
        {
            title: t('银行卡号'),
            key: 'cardNumber',
            align: 'center',
            width: 200,
            fixed: 'left',
        },
        {
            title: t('上架状态'),
            key: 'status',
            align: 'center',
            width: 100,
            render(row) {
                return (
                    <NSpace justify="center">
                        <div>{!!row.status ? t('启用') : t('禁用')}</div>
                        <NSwitch value={!!row.status} onUpdateValue={() => handleStatus(row)} />
                    </NSpace>
                );
            },
        },
        {
            title: t('单笔最小出款金额'),
            key: 'minWithdrawal',
            align: 'center',
            width: 150,
            render(row) {
                return row?.minWithdrawal ? row.minWithdrawal.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,') : '-';
            },
        },
        {
            title: t('单笔最大出款金额'),
            key: 'maxOutgoing',
            align: 'center',
            width: 150,
            render(row) {
                return row?.maxOutgoing ? row.maxOutgoing.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,') : '-';
            },
        },
        {
            title: t('单笔最小收款金额'),
            key: 'minReceipt',
            align: 'center',
            width: 150,
            render(row) {
                return row?.minReceipt ? row.minReceipt.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,') : '-';
            },
        },
        {
            title: t('单笔最大收款金额'),
            key: 'maxReceipt',
            align: 'center',
            width: 150,
            render(row) {
                return row?.maxReceipt ? row.maxReceipt.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,') : '-';
            },
        },
        {
            title: t('每月最大收款额度'),
            key: 'maxCollection',
            align: 'center',
            width: 150,
            render(row) {
                return row?.maxCollection ? row.maxCollection.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,') : '-';
            },
        },
        {
            title: t('收款预警额度'),
            key: 'collectionWarning',
            align: 'center',
            width: 150,
            render(row) {
                return row?.collectionWarning ? row.collectionWarning.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,') : '-';
            },
        },
        {
            title: t('当前收款金额'),
            key: 'currentCollection',
            align: 'center',
            width: 150,
            render(row) {
                return row?.currentCollection ? row.currentCollection.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,') : '-';
            },
        },
        {
            title: t('剩余可用额度'),
            key: 'remainingCredit',
            align: 'center',
            width: 150,
            render(row) {
                return row?.remainingCredit ? row.remainingCredit.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,') : '-';
            },
        },
        {
            title: t('收款状态'),
            key: 'collectionStatus',
            align: 'center',
            width: 100,
        },
        {
            title: t('最后操作人'),
            key: 'updatedBy',
            align: 'center',
            width: 150,
            render(row) {
                return row.updatedBy === null ? row.createdBy : row.updatedBy;
            },
        },
        {
            title: t('最后更新时间'),
            key: 'updatedTime',
            align: 'center',
            width: 200,
        },
        {
            title: t('备注'),
            key: 'remark',
            align: 'center',
            width: 400,
            ellipsis: {
                tooltip: true,
            },
        },

        {
            title: t('操作'),
            key: 'index',
            align: 'center',
            width: 150,
            fixed: 'right',
            render(row) {
                return (
                    <NSpace justify="center">
                        <IconButton
                            text={t('编辑')}
                            icon="ant-design:edit-outlined"
                            type="primary"
                            onClick={() => handleShowModal(row)}
                            auth="edit"
                        />
                        <IconButton
                            text={t('删除')}
                            icon="ant-design:delete-outlined"
                            type="error"
                            onClick={() => handleMap.delete({ params: { id: row.id } })}
                            auth="delete"
                        />
                    </NSpace>
                );
            },
        },
    ];
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('银行名称')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.bankName" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-form-item :label="$t('银行卡号')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.cardNumber" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-form-item :label="$t('持卡人姓名')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.cardHolderName" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('用途')">
                <n-select class="w-150" v-model:value="params.uses" :options="USES" />
            </n-form-item>
            <n-form-item :label="$t('更新时间')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="daterange"
                    :start-placeholder="$t('开始日期')"
                    :end-placeholder="$t('结束日期')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <n-button class="mr-2" color="#149f63" @click="handleQuery" :loading="searchLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('查询') }}
            </n-button>
            <n-button @click="handleReset" color="#ef9f1d" :loading="resetLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('重置') }}
            </n-button>
            <n-button type="info" @click="handleShowModal()" v-auth="'add'">
                <template #icon>
                    <TheIcon icon="ant-design:plus-circle-outlined" :size="16" />
                </template>
                {{ $t('新增收款银行卡') }}
            </n-button>
        </n-space>
        <CustomdataTable
            fixedWidth
            :pagination="pagination"
            :single-line="false"
            :loading="tableLoading"
            :columns="columns"
            :data="dataList"
            :remote="true" />
        <addEditModal v-model:show="showModel" @getData="getData" :curItemdetail="curItemdetail" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
