<script lang="tsx" setup>
    import { deleteBankCardManagement, getBankCardManagement, updateBankChannelManagement } from '@/api';
    import { IconButton, TheIcon } from '@/components/custom/index';
    import { useList, useValidBankChannelSettings } from '@/hooks';
    import usePermission from '@/hooks/usePermission';
    import { DialogReactive, NButton, NSpace, NSwitch, type DataTableColumns } from 'naive-ui';
    import { addEditModal } from './components';

    const { hasPermission } = usePermission();

    const { t } = useI18n();

    const params = ref<Request_API.BankSearchParams>({
        pageNum: 1,
        pageSize: 20,
        bankName: '',
        bankCardnumber: '',
        cardholdersName: '',
        startTime: '',
        endTime: '',
    });

    const { validBankChannelSettings } = useValidBankChannelSettings();

    const {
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
        getData,
    } = useList<Request_API.BankSearchParams, Request_API.Bank>({
        params,
        queryMethod: getBankCardManagement,
        handleOptions: [
            {
                event: 'delete',
                asyncFunction: deleteBankCardManagement,
                text: '确定删除该银行',
                successText: '操作成功',
            },
        ],
        rangeOptions: ['startTime', 'endTime'],
    });

    const handleStatus = (row: Request_API.Bank) => {
        if (!hasPermission('isEnabled')) {
            window.$notification?.warning({ title: t('您没有权限。'), duration: 1500 });
            return;
        }

        if (row.isEnabled) {
            const dialog = window.$dialog?.error({
                title: t('提示'),
                content: t('禁用后，该银行卡不可使用(维护状态)'),
                positiveText: t('确定'),
                negativeText: t('取消'),
                onPositiveClick: async () => {
                    dialog.loading = true;
                    try {
                        await updateBankChannelManagement({ params: { ...row, isEnabled: row.isEnabled.toString() === 'true' ? 0 : 1 } });
                        window.$notification?.success({ title: t('操作成功'), duration: 1000 });
                        getData();
                    } finally {
                        dialog.loading = false;
                    }
                },
            }) as DialogReactive;
        } else {
            const dialog = window.$dialog?.success({
                title: t('提示'),
                content: t('确定要启用该银行卡吗') + '?',
                positiveText: t('确定'),
                negativeText: t('取消'),
                onPositiveClick: async () => {
                    dialog.loading = true;
                    try {
                        await updateBankChannelManagement({ params: { ...row, isEnabled: row.isEnabled.toString() === 'true' ? 0 : 1 } });
                        window.$notification?.success({ title: t('操作成功'), duration: 1000 });
                        getData();
                    } finally {
                        dialog.loading = false;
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
            width: 150,
            fixed: 'left',
        },
        {
            title: t('持卡人姓名'),
            key: 'cardholdersName',
            align: 'center',
            width: 150,
            fixed: 'left',
        },
        {
            title: t('银行卡号'),
            key: 'bankCardnumber',
            align: 'center',
            width: 200,
        },
        {
            title: t('上架状态'),
            key: 'isEnabled',
            align: 'center',
            width: 100,
            render(row) {
                return (
                    <NSpace justify="center">
                        <NSwitch value={!!row.isEnabled} onUpdateValue={() => handleStatus(row)}>
                            {{ checked: () => t('启用'), unchecked: () => t('禁用') }}
                        </NSwitch>
                    </NSpace>
                );
            },
        },
        {
            title: t('单笔最小出款金额'),
            key: 'singleMinPayout',
            align: 'center',
            width: 200,
            render(row) {
                return row?.singleMinPayout !== undefined ? row.singleMinPayout.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,') : '-';
            },
        },
        {
            title: t('单笔最大出款金额'),
            key: 'singleMaxPayout',
            align: 'center',
            width: 200,
            render(row) {
                return row?.singleMaxPayout !== undefined ? row.singleMaxPayout.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,') : '-';
            },
        },
        {
            title: t('单笔最小收款金额'),
            key: 'singleMinReceive',
            align: 'center',
            width: 200,
            render(row) {
                return row?.singleMinReceive !== undefined ? row.singleMinReceive.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,') : '-';
            },
        },
        {
            title: t('单笔最大收款金额'),
            key: 'singleMaxReceive',
            align: 'center',
            width: 200,
            render(row) {
                return row?.singleMaxReceive !== undefined ? row.singleMaxReceive.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,') : '-';
            },
        },
        {
            title: t('每月最大收款额度'),
            key: 'maxMonthlyDeposit',
            align: 'center',
            width: 200,
            render(row) {
                return row?.maxMonthlyDeposit !== undefined ? row.maxMonthlyDeposit.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,') : '-';
            },
        },
        {
            title: t('收款预警额度'),
            key: 'paymentWarningAmount',
            align: 'center',
            width: 200,
            render(row) {
                return row?.paymentWarningAmount !== undefined ? row.paymentWarningAmount.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,') : '-';
            },
        },
        {
            title: t('当前收款金额'),
            key: 'currentPaymentAmount',
            align: 'center',
            width: 200,
            render(row) {
                return row?.currentPaymentAmount !== undefined ? row.currentPaymentAmount.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,') : '-';
            },
        },
        {
            title: t('剩余可用额度'),
            key: 'remainingAvailableCredit',
            align: 'center',
            width: 200,
            render(row) {
                return row?.remainingAvailableCredit !== undefined
                    ? row.remainingAvailableCredit.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')
                    : '-';
            },
        },
        {
            title: t('最后操作人'),
            key: 'updatedBy',
            align: 'center',
            width: 100,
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
            key: 'remarks',
            align: 'center',
            width: 300,
            ellipsis: {
                tooltip: true,
            },
        },

        {
            title: t('操作'),
            key: 'index',
            align: 'center',
            width: 100,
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
                            onClick={() => handleMap.delete(row.id)}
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
                <CustomInput v-model:value="params.bankName" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-form-item :label="$t('银行卡号')" label-placement="left" :show-feedback="false">
                <CustomInput v-model:value="params.bankCardnumber" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-form-item :label="$t('持卡人姓名')" label-placement="left" :show-feedback="false">
                <CustomInput v-model:value="params.cardholdersName" :placeholder="$t('请输入')" />
            </n-form-item>
        </n-space>
        <n-space inline class="mb-10">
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
            <n-button type="info" @click="handleShowModal()" v-auth="'add'">
                <template #icon>
                    <TheIcon icon="ant-design:plus-circle-outlined" :size="16" />
                </template>
                {{ $t('新增收款银行卡') }}
            </n-button>
        </n-space>
        <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" />
        <addEditModal
            v-model:show="showModel"
            @getData="getData"
            :curItemdetail="curItemdetail"
            :validBankChannelSettings="validBankChannelSettings" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
