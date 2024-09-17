<script lang="tsx" setup>
    import { deleteBankChannelSettings, getBankChannelSettings, updateBankChannelSetting } from '@/api';
    import { CustomImage, IconButton, TheIcon } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import usePermission from '@/hooks/usePermission';
    import { NButton, NSpace, NSwitch, type DataTableColumns, type DialogReactive } from 'naive-ui';
    import { addEditModal } from './components';

    const { hasPermission } = usePermission();

    const { t } = useI18n();

    const params = ref<Request_API.BankSearchParams>({
        pageNum: 1,
        pageSize: 20,
        bankName: '',
        startTime: '',
        endTime: '',
    });

    // const STATUS = [
    //     { value: '', label: t('all') },
    //     { value: 1, label: t('enable') },
    //     { value: 0, label: t('disable') },
    // ];

    const {
        // range,
        showModel,
        dataList,
        tableLoading,
        // searchLoading,
        // resetLoading,
        pagination,
        curItemdetail,
        handleMap,
        // handleQuery,
        // handleReset,
        handleShowModal,
        // handleupdateRange,
        getData,
    } = useList<Request_API.BankSearchParams, Request_API.Bank>({
        params,
        queryMethod: getBankChannelSettings,
        handleOptions: [
            {
                event: 'delete',
                asyncFunction: deleteBankChannelSettings,
                text: t('confirm_delete_bank'),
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
                content: t('after_disabling,') + '?',
                positiveText: t('confirm_'),
                negativeText: t('cancel'),
                onPositiveClick: async () => {
                    dialog.loading = true;
                    try {
                        await updateBankChannelSetting({ params: { ...row, isEnabled: Boolean(!row.isEnabled) } });
                        // row.status = Boolean(!row.status);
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
                content: t('are_you_sure_you_want_to') + '?',
                positiveText: t('confirm_'),
                negativeText: t('cancel'),
                onPositiveClick: async () => {
                    dialog.loading = true;
                    try {
                        await updateBankChannelSetting({ params: { ...row, isEnabled: Boolean(!row.isEnabled) } });
                        // row.status = Boolean(!row.status);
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

    const columns: DataTableColumns<Request_API.Bank> = [
        {
            title: t('bank_name'),
            key: 'bankName',
            align: 'center',
            width: 200,
            fixed: 'left',
        },
        {
            title: t('bank_logo'),
            key: 'bankIcon',
            width: 150,
            align: 'center',
            render(row) {
                return <CustomImage src={row.bankIcon}></CustomImage>;
            },
        },
        {
            title: t('listing_status'),
            key: 'isEnabled',
            align: 'center',
            width: 100,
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
            title: t('last_update'),
            key: 'updatedTime',
            align: 'center',
            width: 200,
        },
        {
            title: t('remarks_'),
            key: 'bankRemarks',
            align: 'center',
            width: 400,
            ellipsis: {
                tooltip: true,
            },
        },
        {
            title: t('operator'),
            key: 'updatedBy',
            align: 'center',
            width: 200,
            render(row) {
                return row.updatedBy === null ? row.createdBy : row.updatedBy;
            },
        },
        {
            title: t('operation'),
            key: 'index',
            align: 'center',
            width: 100,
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
                        <IconButton
                            text={t('delete')}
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
    <CommonPage class="cus-scroll-y wh-full p-10 flex-col">
        <n-space inline class="mb-10">
            <!-- <n-form-item :label="$t('bank_name')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.bankName" :placeholder="$t('please_enter')" />
            </n-form-item>
            <n-form-item :label="$t('update_time')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="daterange"
                    :start-placeholder="$t('start_date')"
                    :end-placeholder="$t('end_date')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <n-button class="mr-2" color="#149f63" @click="handleQuery" :loading="searchLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('query') }}
            </n-button>
            <n-button @click="handleReset" color="#ef9f1d" :loading="resetLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('reset') }}
            </n-button> -->
            <n-button type="info" @click="handleShowModal()" v-auth="'add'">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('add_new_bank') }}
            </n-button>
        </n-space>
        <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" />
        <addEditModal v-model:show="showModel" @getData="getData" :curItemdetail="curItemdetail" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
