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
            window.$notification?.warning({ title: t('您没有权限。'), duration: 1500 });
            return;
        }
        if (row.status) {
            const dialog = window.$dialog?.error({
                title: t('提示'),
                content: t('您确定要禁用吗') + '?',
                positiveText: t('确定'),
                negativeText: t('取消'),
                onPositiveClick: async () => {
                    dialog.loading = true;
                    try {
                        await updateDepositTabStatus({ params: { id: row.id, isEnabled: row.isEnabled.toString() === 'true' ? 0 : 1 } });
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
                content: t('您确定要启用吗') + '?',
                positiveText: t('确定'),
                negativeText: t('取消'),
                onPositiveClick: async () => {
                    dialog.loading = true;
                    try {
                        await updateDepositTabStatus({ params: { id: row.id, isEnabled: row.isEnabled.toString() === 'true' ? 0 : 1 } });
                        getData();
                        window.$notification?.success({ title: t('操作成功'), duration: 1000 });
                    } finally {
                        dialog.loading = false;
                    }
                },
            }) as DialogReactive;
        }
    };

    const columns: DataTableColumns<any> = [
        {
            title: t('排序'),
            key: 'sort',
            width: 80,
            align: 'center',
        },
        {
            title: t('页签名称'),
            key: 'pageSignature',
            align: 'center',
            width: 200,
            fixed: 'left',
        },
        {
            title: t('角标图片'),
            key: 'pictures',
            width: 150,
            align: 'center',
            render(row) {
                return <CustomImage src={row.pictures}></CustomImage>;
            },
        },
        {
            title: t('状态'),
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
            title: t('最后更新时间'),
            key: 'lastOperationTime',
            align: 'center',
            width: 200,
        },
        {
            title: t('操作人'),
            key: 'lastOperation',
            align: 'center',
            width: 200,
        },
        {
            title: t('操作'),
            key: 'index',
            align: 'center',
            width: 80,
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
