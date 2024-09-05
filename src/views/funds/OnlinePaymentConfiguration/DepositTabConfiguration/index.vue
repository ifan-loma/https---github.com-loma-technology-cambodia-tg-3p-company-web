<script lang="tsx" setup>
    import { depositTabList, updateDepositTabStatus } from '@/api';
    import { CustomImage, IconButton } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import usePermission from '@/hooks/usePermission';
    import { NSpace, NSwitch, type DataTableColumns, type DialogReactive } from 'naive-ui';
    import { addEditModal } from './components';

    const { hasPermission } = usePermission();

    const { t } = useI18n();

    const params = ref<Request_API.DepositTabSearchParams>({
        pageNum: 1,
        pageSize: 20,
    });

    const { showModel, dataList, tableLoading, pagination, curItemdetail, handleShowModal, getData } = useList<
        Request_API.DepositTabSearchParams,
        Request_API.DepositTab
    >({
        params,
        queryMethod: depositTabList,
    });

    const handleStatus = (row: any) => {
        if (!hasPermission('isEnabled')) {
            window.$notification?.warning({ title: t('you_do_not'), duration: 1500 });
            return;
        }
        if (row.status) {
            const dialog = window.$dialog?.error({
                title: t('tip'),
                content: t('are_you_sure') + '?',
                positiveText: t('confirm_'),
                negativeText: t('cancel'),
                onPositiveClick: async () => {
                    dialog.loading = true;
                    try {
                        await updateDepositTabStatus({ params: { id: row.id, isEnabled: row.isEnabled.toString() === 'true' ? 0 : 1 } });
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
                content: t('are_you') + '?',
                positiveText: t('confirm_'),
                negativeText: t('cancel'),
                onPositiveClick: async () => {
                    dialog.loading = true;
                    try {
                        await updateDepositTabStatus({ params: { id: row.id, isEnabled: row.isEnabled.toString() === 'true' ? 0 : 1 } });
                        getData();
                        window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
                    } finally {
                        dialog.loading = false;
                    }
                },
            }) as DialogReactive;
        }
    };

    const columns: DataTableColumns<any> = [
        {
            title: t('sort'),
            key: 'sort',
            width: 80,
            align: 'center',
        },
        {
            title: t('tab_name'),
            key: 'pageSignature',
            align: 'center',
            width: 200,
            fixed: 'left',
        },
        {
            title: t('badge_image'),
            key: 'pictures',
            width: 150,
            align: 'center',
            render(row) {
                return <CustomImage src={row.pictures}></CustomImage>;
            },
        },
        {
            title: t('status'),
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
            key: 'lastOperationTime',
            align: 'center',
            width: 200,
        },
        {
            title: t('operator'),
            key: 'lastOperation',
            align: 'center',
            width: 200,
        },
        {
            title: t('operation'),
            key: 'index',
            align: 'center',
            width: 80,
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
        <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" />
        <addEditModal v-model:show="showModel" @getData="getData" :curItemdetail="curItemdetail" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
