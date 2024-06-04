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
                text: '确定删除银行',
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
                content: t('禁用后，该银行不可使用(维护状态)'),
                positiveText: t('确定'),
                negativeText: t('取消'),
                onPositiveClick: async () => {
                    dialog.loading = true;
                    try {
                        await updateBankChannelSetting({ params: { ...row, isEnabled: Boolean(!row.isEnabled) } });
                        // row.status = Boolean(!row.status);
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
                        await updateBankChannelSetting({ params: { ...row, isEnabled: Boolean(!row.isEnabled) } });
                        // row.status = Boolean(!row.status);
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
            title: t('银行名称'),
            key: 'bankName',
            align: 'center',
            width: 200,
            fixed: 'left',
        },
        {
            title: t('银行图标'),
            key: 'bankIcon',
            width: 150,
            align: 'center',
            render(row) {
                return <CustomImage src={row.bankIcon}></CustomImage>;
            },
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
            title: t('最后更新时间'),
            key: 'updatedTime',
            align: 'center',
            width: 200,
        },
        {
            title: t('备注'),
            key: 'bankRemarks',
            align: 'center',
            width: 400,
            ellipsis: {
                tooltip: true,
            },
        },
        {
            title: t('操作人'),
            key: 'updatedBy',
            align: 'center',
            width: 200,
            render(row) {
                return row.updatedBy === null ? row.createdBy : row.updatedBy;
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
            <!-- <n-form-item :label="$t('银行名称')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.bankName" :placeholder="$t('请输入')" />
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
            </n-button> -->
            <n-button type="info" @click="handleShowModal()" v-auth="'add'">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('新增银行') }}
            </n-button>
        </n-space>
        <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" />
        <addEditModal v-model:show="showModel" @getData="getData" :curItemdetail="curItemdetail" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
