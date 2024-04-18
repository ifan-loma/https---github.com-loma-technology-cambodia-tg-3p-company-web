<script lang="tsx" setup>
    // import { type DataTableColumns, type DialogReactive, NButton, NSpace, NSwitch } from 'naive-ui';
    import { type DataTableColumns, type DialogReactive, NSpace, NSwitch } from 'naive-ui';
    // import { TheIcon, IconButton, CustomImage } from '@/components/custom/index';
    import { IconButton, CustomImage } from '@/components/custom/index';
    import { addEditModal } from './components';
    import { depositTabList, updateDepositTabStatus } from '@/api';
    import { useList } from '@/hooks';
    import usePermission from '@/hooks/usePermission';

    const { hasPermission } = usePermission();

    const { t } = useI18n();

    const params = ref<Request_API.DepositTabSearchParams>({
        pageNum: 1,
        pageSize: 20,
        pageSignature: '',
        startTime: '',
        endTime: '',
    });

    // const STATUS = [
    //     { value: '', label: t('全部') },
    //     { value: 1, label: t('启用') },
    //     { value: 0, label: t('禁用') },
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
        // handleQuery,
        // handleReset,
        handleShowModal,
        // handleupdateRange,
        getData,
    } = useList<Request_API.DepositTabSearchParams, Request_API.DepositTab>({
        params,
        queryMethod: depositTabList,
        rangeOptions: ['startTime', 'endTime'],
    });

    const handleStatus = (row: Request_API.DepositTab) => {
        if (!hasPermission('status')) {
            window.$notification?.warning({ title: t('您没有权限。'), duration: 1500 });
            return;
        }
        console.log('status', row.status);
        if (row.status) {
            const dialog = window.$dialog?.error({
                title: t('提示'),
                content: t('您确定要禁用吗') + '?',
                positiveText: t('确定'),
                negativeText: t('取消'),
                onPositiveClick: async () => {
                    dialog.loading = true;
                    try {
                        await updateDepositTabStatus({ params: { id: row.id, status: Boolean(!row.status) } });
                        // row.status = Boolean(!row.status);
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
                        await updateDepositTabStatus({ params: { id: row.id, status: Boolean(!row.status) } });
                        // row.status = Boolean(!row.status);
                        getData();
                        window.$notification?.success({ title: t('操作成功'), duration: 1000 });
                    } finally {
                        dialog.loading = false;
                    }
                },
            }) as DialogReactive;
        }
    };

    const columns: DataTableColumns<Request_API.DepositTab> = [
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
            key: 'status',
            align: 'center',
            width: 100,
            render(row) {
                return (
                    <NSpace justify="center">
                        <NSwitch value={!!row.status} onUpdateValue={() => handleStatus(row)}>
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
        <!-- <n-space inline class="mb-10">
            <n-form-item :label="$t('页签名称')" label-placement="left" :show-feedback="false">
                <CustomInput v-model:value="params.pageSignature" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-form-item :label="$t('更新时间')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="daterange"
                    :start-placeholder="$t('开始日期')"
                    :end-placeholder="$t('结束日期')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <n-button class="mr-2" type="primary" @click="handleQuery" :loading="searchLoading" v-auth="'query'">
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
                {{ $t('新增') }}
            </n-button>
        </n-space> -->
        <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" />
        <addEditModal v-model:show="showModel" @getData="getData" :curItemdetail="curItemdetail" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
