<script lang="tsx" setup>
    import { changeStatusOfOnlineDepositType, onlineDepositTypeList } from '@/api';
    import { CustomImage, IconButton, TheIcon } from '@/components/custom/index';
    import { useCurrencyList, useDepositTabSelectList, useDepositTypeSelectList, useList } from '@/hooks';
    import usePermission from '@/hooks/usePermission';
    import { NButton, NSpace, NSwitch, type DataTableColumns, type DialogReactive } from 'naive-ui';
    import { addEditModal } from './components';

    const { hasPermission } = usePermission();
    const { t } = useI18n();
    const { currencyList } = useCurrencyList();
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
        { value: '', label: t('all') },
        { value: 1, label: t('enable') },
        { value: 0, label: t('disable') },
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
            window.$notification?.warning({ title: t('you_do_not'), duration: 1500 });
            return;
        }
        if (row.isEnabled) {
            const dialog = window.$dialog?.error({
                title: t('tip'),
                content: t('are_you_sure') + '?',
                positiveText: t('confirm_'),
                negativeText: t('cancel'),
                onPositiveClick: async () => {
                    dialog.loading = true;
                    try {
                        await changeStatusOfOnlineDepositType({ params: { id: row.id, isEnabled: row.isEnabled.toString() === 'true' ? 0 : 1 } });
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
                        await changeStatusOfOnlineDepositType({ params: { id: row.id, isEnabled: row.isEnabled.toString() === 'true' ? 0 : 1 } });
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
            width: 60,
            align: 'center',
        },
        {
            title: t('deposit_type'),
            key: 'depositType',
            align: 'center',
            width: 120,
            fixed: 'left',
        },
        {
            title: t('display_name'),
            key: 'displayName',
            width: 120,
            align: 'center',
        },
        {
            title: t('currency_type'),
            key: 'currency',
            width: 120,
            align: 'center',
        },
        {
            title: t('deposit_tab'),
            key: 'depositPageSignature',
            width: 120,
            align: 'center',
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
            title: t('icon'),
            key: 'superscript',
            width: 150,
            align: 'center',
            render(row) {
                return <CustomImage src={row.superscript}></CustomImage>;
            },
        },
        {
            title: t('last_update'),
            key: 'lastOperationTime',
            align: 'center',
            width: 170,
        },

        {
            title: t('operator'),
            key: 'lastOperation',
            align: 'center',
            width: 140,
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
        <n-space inline class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('status')">
                <n-select class="w-150" v-model:value="params.isEnabled" :options="STATUS" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('supported_currencies')">
                <n-select
                    class="w-200"
                    v-model:value="params.currencyId"
                    :options="[{ currencyId: '', currencyName: t('all') }, ...currencyList]"
                    label-field="currencyName"
                    value-field="currencyId" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('deposit_type')">
                <n-select
                    class="w-200"
                    v-model:value="params.depositTypeId"
                    :options="[{ id: '', displayName: t('all') }, ...depositTypeSelectList]"
                    label-field="displayName"
                    value-field="id" />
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
            <!-- <n-button type="info" @click="handleShowModal()" v-auth="'add'">
                <template #icon>
                    <TheIcon icon="ant-design:plus-circle-outlined" :size="16" />
                </template>
                {{ $t('add_new') }}
            </n-button> -->
        </n-space>
        <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" />
        <addEditModal
            v-model:show="showModel"
            @getData="refresh"
            :curItemdetail="curItemdetail"
            :currencySelectList="currencyList"
            :depositTabSelectList="depositTabSelectList"
            :_useDepositTypeSelectList="_useDepositTypeSelectList" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
