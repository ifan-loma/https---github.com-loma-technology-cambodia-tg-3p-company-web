<script lang="tsx" setup>
    import { changeStatusOfOnlineDepositType, onlineDepositTypeList } from '@/api';
    import { CustomImage, IconButton, TheIcon } from '@/components/custom/index';
    import { useCurrencySelectList, useDepositTabSelectList, useDepositTypeSelectList, useList } from '@/hooks';
    import usePermission from '@/hooks/usePermission';
    import { NButton, NSpace, NSwitch, type DataTableColumns, type DialogReactive } from 'naive-ui';
    import { addEditModal } from './components';

    const { hasPermission } = usePermission();
    const { t } = useI18n();
    const { currencySelectList } = useCurrencySelectList();
    const { depositTypeSelectList, _useDepositTypeSelectList } = useDepositTypeSelectList();
    const { depositTabSelectList } = useDepositTabSelectList();

    const params = ref<Request_API.depositTypeQueryParams>({
        pageNum: 1,
        pageSize: 20,
        depositTypeId: '',
        currencyId: '',
        isEnabled: '',
    });

    const STATUS = [
        { value: '', label: t('全部') },
        { value: 1, label: t('启用') },
        { value: 0, label: t('禁用') },
    ];

    const {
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
        getData,
    } = useList<Request_API.depositTypeQueryParams, Request_API.PaymentType>({
        params,
        queryMethod: onlineDepositTypeList,
    });

    const refresh = () => {
        _useDepositTypeSelectList();
        getData();
    };

    const handleStatus = (row: any) => {
        if (!hasPermission('isEnabled')) {
            window.$notification?.warning({ title: t('您没有权限。'), duration: 1500 });
            return;
        }
        if (row.isEnabled) {
            const dialog = window.$dialog?.error({
                title: t('提示'),
                content: t('您确定要禁用吗') + '?',
                positiveText: t('确定'),
                negativeText: t('取消'),
                onPositiveClick: async () => {
                    dialog.loading = true;
                    try {
                        await changeStatusOfOnlineDepositType({ params: { id: row.id, isEnabled: row.isEnabled.toString() === 'true' ? 0 : 1 } });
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
                        await changeStatusOfOnlineDepositType({ params: { id: row.id, isEnabled: row.isEnabled.toString() === 'true' ? 0 : 1 } });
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
            width: 60,
            align: 'center',
        },
        {
            title: t('存款类型'),
            key: 'depositType',
            align: 'center',
            width: 120,
            fixed: 'left',
        },
        {
            title: t('显示名称'),
            key: 'displayName',
            width: 120,
            align: 'center',
        },
        {
            title: t('货币类型'),
            key: 'currency',
            width: 120,
            align: 'center',
        },
        {
            title: t('存款页签'),
            key: 'depositPageSignature',
            width: 120,
            align: 'center',
        },
        {
            title: t('状态'),
            key: 'isEnabled',
            align: 'center',
            width: 120,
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
            title: t('图标'),
            key: 'superscript',
            width: 150,
            align: 'center',
            render(row) {
                return <CustomImage src={row.superscript}></CustomImage>;
            },
        },
        {
            title: t('最后更新时间'),
            key: 'lastOperationTime',
            align: 'center',
            width: 170,
        },

        {
            title: t('操作人'),
            key: 'lastOperation',
            align: 'center',
            width: 140,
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
        <n-space inline class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('状态')">
                <n-select class="w-150" v-model:value="params.isEnabled" :options="STATUS" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('支持币种')">
                <n-select
                    class="w-200"
                    v-model:value="params.currencyId"
                    :options="[{ currencyId: '', currencyName: t('全部') }, ...currencySelectList]"
                    label-field="currencyName"
                    value-field="currencyId" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('存款类型')">
                <n-select
                    class="w-200"
                    v-model:value="params.depositTypeId"
                    :options="[{ id: '', displayName: t('全部') }, ...depositTypeSelectList]"
                    label-field="displayName"
                    value-field="id" />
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
            <!-- <n-button type="info" @click="handleShowModal()" v-auth="'add'">
                <template #icon>
                    <TheIcon icon="ant-design:plus-circle-outlined" :size="16" />
                </template>
                {{ $t('新增') }}
            </n-button> -->
        </n-space>
        <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" />
        <addEditModal
            v-model:show="showModel"
            @getData="refresh"
            :curItemdetail="curItemdetail"
            :currencySelectList="currencySelectList"
            :depositTabSelectList="depositTabSelectList"
            :_useDepositTypeSelectList="_useDepositTypeSelectList" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
