<script lang="tsx" setup>
    import { deleteBankChannelSettings, getBankChannelSettings, updateBankChannelSetting } from '@/api';
    import { TheIcon } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import usePermission from '@/hooks/usePermission';
    import { NAvatar, NButton, NSpace, NSwitch, type DialogReactive } from 'naive-ui';
    import { addEditModal } from './components';

    defineOptions({
        name: 'bankList',
    });

    const { hasPermission } = usePermission();

    const { t } = useI18n();

    const params = ref({
        pageNum: 1,
        pageSize: 20,
        bankName: '',
        startTime: '',
        endTime: '',
    });

    const { showModel, dataList, tableLoading, pagination, curItemdetail, handleMap, handleShowModal, getData } = useList({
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

    const handleStatus = (row: any) => {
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
                        getData();
                        window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
                    } finally {
                        dialog.loading = false;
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
                        getData();
                        window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
                    } finally {
                        dialog.loading = false;
                    }
                },
            }) as DialogReactive;
        }
    };

    const columns = [
        {
            title: t('bank_name'),
            key: 'bankName',
            align: 'center',
        },
        {
            title: t('bank_logo'),
            key: 'bankIcon',
            align: 'center',
            render(row) {
                return <NAvatar src={row.bankIcon} round class="bg-#ffffff" />;
            },
        },
        {
            title: t('status'),
            key: 'isEnabled',
            align: 'center',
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
            title: t('update_time'),
            key: 'updatedTime',
            align: 'center',
        },
        {
            title: t('remark'),
            key: 'bankRemarks',
            align: 'center',
        },
        {
            title: t('operator'),
            key: 'updatedBy',
            align: 'center',
            render(row) {
                return row.updatedBy === null ? row.createdBy : row.updatedBy;
            },
        },
        {
            title: t('operation'),
            key: 'index',
            align: 'center',
            fixed: 'right',
            render(row: any) {
                return (
                    <NSpace justify="center">
                        <NButton text type="info" onClick={() => handleShowModal(row)}>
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
            <n-button type="primary" @click="handleShowModal()" v-auth="'add'">
                <template #icon>
                    <TheIcon icon="ant-design:plus-circle-outlined" :size="16" />
                </template>
                {{ $t('add_new_bank') }}
            </n-button>
        </n-space>
        <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" />
        <addEditModal v-model:show="showModel" @getData="getData" :curItemdetail="curItemdetail" />
    </CommonPage>
</template>
