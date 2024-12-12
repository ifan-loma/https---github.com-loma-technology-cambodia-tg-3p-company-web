<script lang="tsx" setup>
    import { deleteBankCardManagement, getBankCardManagement, updateBankChannelManagement } from '@/api';
    import { TheIcon } from '@/components/custom/index';
    import { useList, useValidBankChannelSettings } from '@/hooks';
    import usePermission from '@/hooks/usePermission';
    import { DialogReactive, NButton, NSpace, NSwitch, type DataTableColumns } from 'naive-ui';
    import { addEditModal } from './components';

    defineOptions({
        name: 'bankCardList',
    });
    const { hasPermission } = usePermission();

    const { t } = useI18n();

    const params = ref<Request_API.BankSearchParams>({
        pageNum: 1,
        pageSize: 20,
        bankName: '',
        bankCardnumber: '',
        cardholdersName: '',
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
                text: t('confirm_delete_this_bank'),
                successText: t('operation_successful'),
            },
        ],
        rangeOptions: ['startTime', 'endTime'],
    });

    const handleStatus = (row: Request_API.Bank) => {
        if (!hasPermission('isEnabled')) {
            window.$notification?.warning({ title: t('you_do_not'), duration: 1500 });
            return;
        }

        if (row.isEnabled) {
            const dialog = window.$dialog?.error({
                title: t('tip'),
                content: t('after_disabling,_this') + '?',
                positiveText: t('confirm_'),
                negativeText: t('cancel'),
                onPositiveClick: async () => {
                    dialog.loading = true;
                    try {
                        await updateBankChannelManagement({ params: { ...row, isEnabled: row.isEnabled.toString() === 'true' ? 0 : 1 } });
                        window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
                        getData();
                    } finally {
                        dialog.loading = false;
                    }
                },
            }) as DialogReactive;
        } else {
            const dialog = window.$dialog?.success({
                title: t('tip'),
                content: t('are_you_sure_you_want_to_enable_this') + '?',
                positiveText: t('confirm_'),
                negativeText: t('cancel'),
                onPositiveClick: async () => {
                    dialog.loading = true;
                    try {
                        await updateBankChannelManagement({ params: { ...row, isEnabled: row.isEnabled.toString() === 'true' ? 0 : 1 } });
                        window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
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
            title: t('sort'),
            key: 'sort',
            align: 'center',
            width: 80,
        },
        {
            title: t('cardholder_name'),
            key: 'cardholdersName',
            align: 'center',
            width: 150,
            fixed: 'left',
        },
        {
            title: t('bank_name'),
            key: 'bankName',
            align: 'center',
            width: 150,
        },
        {
            title: t('bank_card_number'),
            key: 'bankCardnumber',
            align: 'center',
            width: 200,
        },
        {
            title: t('status'),
            key: 'isEnabled',
            align: 'center',
            width: 120,
            render(row) {
                return (
                    <NSpace justify="center">
                        <NSwitch value={!!row.isEnabled} onUpdateValue={() => handleStatus(row)}>
                            {{ checked: () => t('enable'), unchecked: () => t('disable') }}
                        </NSwitch>
                    </NSpace>
                );
            },
        },
        {
            title: t('Single_withdrawal_amount_range'),
            key: '',
            align: 'center',
            width: 200,
            render(row: any) {
                return (
                    row.singleMinPayout.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,') +
                    ' - ' +
                    row.singleMaxPayout.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')
                );
            },
        },
        {
            title: t('Single_payment_amount_range'),
            key: '',
            align: 'center',
            width: 200,
            render(row: any) {
                return (
                    row.singleMinReceive.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,') +
                    ' - ' +
                    row.singleMaxReceive.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')
                );
            },
        },
        {
            title: t('monthly_maximum'),
            key: 'maxMonthlyDeposit',
            align: 'center',
            width: 200,
            render(row) {
                return row?.maxMonthlyDeposit !== undefined ? row.maxMonthlyDeposit.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,') : '-';
            },
        },
        {
            title: t('receiving_warning'),
            key: 'paymentWarningAmount',
            align: 'center',
            width: 200,
            render(row) {
                return row?.paymentWarningAmount !== undefined ? row.paymentWarningAmount.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,') : '-';
            },
        },
        {
            title: t('current_receiving'),
            key: 'currentPaymentAmount',
            align: 'center',
            width: 200,
            render(row) {
                return row?.currentPaymentAmount !== undefined ? row.currentPaymentAmount.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,') : '-';
            },
        },
        {
            title: t('remaining_available'),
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
            title: t('last_operator_'),
            key: 'updatedBy',
            align: 'center',
            width: 140,
            render(row) {
                return row.updatedBy === null ? row.createdBy : row.updatedBy;
            },
        },
        {
            title: t('last_update'),
            key: 'updatedTime',
            align: 'center',
            width: 200,
        },
        {
            title: t('remark'),
            key: 'remarks',
            align: 'center',
            width: 160,
            ellipsis: {
                tooltip: true,
            },
        },

        {
            title: t('operation'),
            key: 'index',
            align: 'center',
            width: 160,
            fixed: 'right',
            render(row) {
                return (
                    <NSpace justify="center">
                        <NButton text type="primary" onClick={() => handleShowModal(row)}>
                            {{ default: () => t('edit'), icon: () => <TheIcon icon="ep:edit"></TheIcon> }}
                        </NButton>
                        <NButton text type="error" onClick={() => handleMap.delete(row.id)}>
                            {{ default: () => t('delete'), icon: () => <TheIcon icon="ep:delete"></TheIcon> }}
                        </NButton>
                    </NSpace>
                );
            },
        },
    ];
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-10 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('bank_name')" label-placement="left" :show-feedback="false">
                <CustomInput v-model:value="params.bankName" :placeholder="$t('please_enter')" />
            </n-form-item>
            <n-form-item :label="$t('bank_card_number')" label-placement="left" :show-feedback="false">
                <CustomInput v-model:value="params.bankCardnumber" :placeholder="$t('please_enter')" />
            </n-form-item>
            <n-form-item :label="$t('cardholder_name')" label-placement="left" :show-feedback="false">
                <CustomInput v-model:value="params.cardholdersName" :placeholder="$t('please_enter')" />
            </n-form-item>
            <n-button type="success" @click="handleQuery" :loading="searchLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('query') }}
            </n-button>
            <n-button @click="handleReset" type="warning" :loading="resetLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('reset') }}
            </n-button>
            <n-button type="primary" @click="handleShowModal()" v-auth="'add'">
                <template #icon>
                    <TheIcon icon="ant-design:plus-circle-outlined" :size="16" />
                </template>
                {{ $t('add_new_receiving') }}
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
