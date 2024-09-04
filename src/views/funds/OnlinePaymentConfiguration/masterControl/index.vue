<script lang="tsx" setup>
    import { type DataTableColumns, type DialogReactive, NButton, NSpace, NSwitch } from 'naive-ui';
    import { TheIcon, IconButton } from '@/components/custom/index';
    import { addEditModal } from './components';
    import { postfindBlackListIps } from '@/api';
    import { useList } from '@/hooks';

    const { t } = useI18n();

    const params = ref<Request_API.PaymentTypeSearchParams>({
        pageNum: 1,
        pageSize: 20,
        status: '',
        paymentMethodId: '',
        paymentCompany: '',
        currencyId: '',
        vendorId: '',
        channelName: '',
        paymentTypeId: '',
        startTime: '',
        endTime: '',
    });

    const STATUS = [
        { value: '', label: t('all') },
        { value: 1, label: t('enable') },
        { value: 0, label: t('disable') },
    ];

    const PAYMENT_METHOD = [{ value: '', label: t('all') }];

    const SUPPORT_CURRENCY = [{ value: '', label: t('all') }];

    const {
        range,
        showModel,
        dataList,
        tableLoading,
        searchLoading,
        resetLoading,
        pagination,
        curItemdetail,
        handleQuery,
        handleReset,
        handleShowModal,
        handleupdateRange,
        getData,
    } = useList<Request_API.PaymentTypeSearchParams, Request_API.PaymentType>({
        params,
        queryMethod: postfindBlackListIps,
        rangeOptions: ['startTime', 'endTime'],
    });

    const handleStatus = (row: Request_API.PaymentType) => {
        // if (!hasPermission('edit')) {
        //     window.$message?.warning(t('you_do'));
        //     return;
        // }
        console.log('status', row.status);
        if (row.status) {
            const dialog = window.$dialog?.error({
                title: t('tip'),
                content: t('are_you_sure') + '?',
                positiveText: t('confirm_'),
                negativeText: t('cancel'),
                onPositiveClick: async () => {
                    dialog.loading = true;
                    try {
                        // await putMerchantupdateStatus({ params: { merchantId: row.id, status: Boolean(!row.status) } });
                        getData();
                        window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
                    } finally {
                        dialog.loading = false;
                        // row.loading = false;
                    }
                },
            }) as DialogReactive;
        } else {
            const dialog = window.$dialog?.success({
                title: t('tip'),
                content: t('are_you') + '?',
                positiveText: t('confirm_'),
                negativeText: t('cancel'),
                onPositiveClick: async () => {
                    dialog.loading = true;
                    try {
                        // await putMerchantupdateStatus({ params: { merchantId: row.id, status: Boolean(!row.status) } });
                        getData();
                        window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
                    } finally {
                        dialog.loading = false;
                        // row.loading = false;
                    }
                },
            }) as DialogReactive;
        }
    };

    const columns: DataTableColumns<Request_API.PaymentType> = [
        {
            title: t('payment_type'),
            key: 'paymentTypeId',
            align: 'center',
            width: 150,
            fixed: 'left',
        },
        {
            title: t('payment_vendor'),
            key: 'paymentCompany',
            width: 150,
            align: 'center',
        },
        {
            title: t('vendor_code'),
            key: 'vendorId',
            width: 150,
            align: 'center',
        },
        {
            title: t('supported_currencies'),
            key: 'currencyId',
            width: 150,
            align: 'center',
        },
        {
            title: t('single_transaction'),
            key: 'individualLimit',
            width: 150,
            align: 'center',
        },
        // {
        //     title: t('fixed_amount'),
        //     key: 'fixedAmount',
        //     width: 150,
        //     align: 'center',
        // },
        {
            title: t('remarks'),
            key: 'remark',
            width: 400,
            align: 'center',
        },
        {
            title: t('status'),
            key: 'status',
            align: 'center',
            width: 100,
            render(row) {
                return (
                    <NSpace justify="center">
                        <div>{!!row.status ? t('enable') : t('disable')}</div>
                        <NSwitch value={!!row.status} onUpdateValue={() => handleStatus(row)} />
                    </NSpace>
                );
            },
        },
        {
            title: t('operator'),
            key: 'createdBy',
            align: 'center',
            width: 200,
            render(row) {
                return row.createdBy ?? '-';
            },
        },
        {
            title: t('creation_time'),
            key: 'createdTime',
            align: 'center',
            width: 200,
        },
        {
            title: t('last_operator_'),
            key: 'updatedBy',
            align: 'center',
            width: 200,
            render(row) {
                return row.updatedBy ?? '-';
            },
        },

        {
            title: t('last_update'),
            key: 'updatedTime',
            align: 'center',
            width: 200,
        },
        {
            title: t('operation'),
            key: 'index',
            align: 'center',
            width: 150,
            fixed: 'right',
            render(row) {
                return (
                    <NSpace justify="center">
                        <IconButton
                            text={t('edit')}
                            icon="ant-design:edit-outlined"
                            type="primary"
                            onClick={() => handleShowModal(row)}
                            auth="edit"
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
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('status')">
                <n-select class="w-150" v-model:value="params.status" :options="STATUS" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('withdrawal_type')">
                <n-select class="w-150" v-model:value="params.paymentMethodId" :options="PAYMENT_METHOD" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('supported_currencies')">
                <n-select class="w-150" v-model:value="params.currencyId" :options="SUPPORT_CURRENCY" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('payment_vendor')">
                <n-input v-model:value="params.paymentCompany" :placeholder="$t('please_enter')" />
            </n-form-item>
            <n-form-item :label="$t('vendor_code')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.vendorId" :placeholder="$t('please_enter')" />
            </n-form-item>
            <n-form-item :label="$t('update_time')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="daterange"
                    :start-placeholder="$t('start_date')"
                    :end-placeholder="$t('end_date')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <n-button class="mr-2" type="primary" @click="handleQuery" :loading="searchLoading" v-auth="'query'">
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
            <n-button type="info" @click="handleShowModal()" v-auth="'add'">
                <template #icon>
                    <TheIcon icon="ant-design:plus-circle-outlined" :size="16" />
                </template>
                {{ $t('online_withdrawal') }}
            </n-button>
        </n-space>
        <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" />
        <addEditModal v-model:show="showModel" @getData="getData" :curItemdetail="curItemdetail" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
