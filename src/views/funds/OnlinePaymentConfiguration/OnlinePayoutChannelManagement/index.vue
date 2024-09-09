<script lang="tsx" setup>
    import { editDepositChannelStatus, getSelectByCurrencyId, payoutChannelList } from '@/api';
    import { IconButton, TheIcon } from '@/components/custom/index';
    import { useCurrencyList, useList } from '@/hooks';
    import usePermission from '@/hooks/usePermission';
    import { NButton, NSpace, NSwitch, type DataTableColumns, type DialogReactive } from 'naive-ui';
    import { addEditModal } from './components';

    const { hasPermission } = usePermission();

    const { t } = useI18n();

    const params = ref<Request_API.withdrawChannelParams>({
        pageNum: 1,
        pageSize: 20,
        isEnabled: '', //状态
        currencyId: '', //货币类型
        payerName: '', //支付厂商
    });

    const { currencyList } = useCurrencyList();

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
    } = useList<Request_API.withdrawChannelParams, any>({
        params,
        queryMethod: payoutChannelList,
        rangeOptions: ['startTime', 'endTime'],
    });

    const handleStatus = (row: Request_API.PaymentType) => {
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
                        await editDepositChannelStatus({ params: { id: row.id, isEnabled: row.isEnabled === 1 ? 0 : 1 } });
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
                        await editDepositChannelStatus({ params: { id: row.id, isEnabled: row.isEnabled === 1 ? 0 : 1 } });
                        getData();
                        window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
                    } finally {
                        dialog.loading = false;
                    }
                },
            }) as DialogReactive;
        }
    };

    const columns: DataTableColumns<Request_API.PaymentType> = [
        {
            title: t('sort'),
            key: 'orderSort',
            width: 80,
            align: 'center',
        },
        {
            title: t('payment_vendor'),
            key: 'payerName',
            width: 150,
            align: 'center',
        },
        {
            title: t('currency_type'),
            key: 'currencyName',
            width: 150,
            align: 'center',
        },
        {
            title: t('channel_name'),
            key: 'channelName',
            width: 150,
            align: 'center',
        },
        {
            title: t('single_transaction'),
            key: 'individualLimit',
            width: 160,
            align: 'center',
            render(row) {
                return row.singleMinAmount + ' - ' + row.singleMaxAmount;
            },
        },
        {
            title: t('remarks'),
            key: 'remark',
            width: 160,
            align: 'center',
            ellipsis: {
                tooltip: true,
            },
        },
        {
            title: t('status'),
            key: 'isEnabled',
            align: 'center',
            width: 150,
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
            title: t('creator'),
            key: 'createdBy',
            align: 'center',
            width: 140,
        },
        {
            title: t('creation_time'),
            key: 'createdTime',
            align: 'center',
            width: 170,
        },
        {
            title: t('last_operator_'),
            key: 'updatedBy',
            align: 'center',
            width: 140,
        },

        {
            title: t('last_update'),
            key: 'updatedTime',
            align: 'center',
            width: 170,
        },
        {
            title: t('operation'),
            key: 'index',
            align: 'center',
            width: 80,
            fixed: 'right',
            render(row: any) {
                return (
                    <NSpace justify="center">
                        <IconButton
                            text={t('edit')}
                            icon="ant-design:edit-outlined"
                            loading={row.loading}
                            type="primary"
                            onClick={() => edit(row)}
                            auth="edit"
                        />
                    </NSpace>
                );
            },
        },
    ];

    const payerSelectList = ref([]);
    const currencyUpdate = async (value: number) => {
        const { datas } = await getSelectByCurrencyId({
            params: {
                currencyId: value,
            },
        });
        payerSelectList.value = datas;
    };

    const edit = async (row: any) => {
        row.loading = true;
        payerSelectList.value = [];
        await currencyUpdate(row.currencyId);
        row.loading = false;
        handleShowModal(row);
    };
    const add = () => {
        payerSelectList.value = [];
        handleShowModal();
    };
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-10 flex-col">
        <n-space inline class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('payment_vendor')">
                <CustomInput v-model:value="params.payerName" :placeholder="$t('please_enter')" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('currency_type')">
                <n-select
                    class="w-150"
                    v-model:value="params.currencyId"
                    :options="[{ currencyId: '', currencyName: t('all') }, ...currencyList]"
                    label-field="currencyName"
                    value-field="currencyId" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('status')">
                <n-select class="w-150" v-model:value="params.isEnabled" :options="STATUS" />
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
            <n-button type="info" @click="add" v-auth="'add'">
                <template #icon>
                    <TheIcon icon="ant-design:plus-circle-outlined" :size="16" />
                </template>
                {{ $t('add_new') }}
            </n-button>
        </n-space>
        <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" />
        <addEditModal
            v-model:show="showModel"
            @getData="getData"
            :curItemdetail="curItemdetail"
            :payerSelectList="payerSelectList"
            :currencySelectList="currencyList"
            @currencyUpdate="currencyUpdate" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
