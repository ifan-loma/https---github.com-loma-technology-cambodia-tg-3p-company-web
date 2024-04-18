<script lang="tsx" setup>
    import { type DataTableColumns, type DialogReactive, NButton, NSpace, NSwitch } from 'naive-ui';
    import { TheIcon, IconButton } from '@/components/custom/index';
    import { addEditModal } from './components';
    import { payoutChannelList, updatePayoutChannel } from '@/api';
    import { useList, useCurrencySelectList, usePayerSelectList } from '@/hooks';
    import usePermission from '@/hooks/usePermission';

    const { hasPermission } = usePermission();

    const { t } = useI18n();

    const params = ref<Request_API.PaymentTypeSearchParams>({
        pageNum: 1,
        pageSize: 20,
        channelStatus: '',
        currencyCode: '',
        paymentCompany: '',
    });

    const { currencySelectList } = useCurrencySelectList();
    const { payerSelectList } = usePayerSelectList();

    const STATUS = [
        { value: '', label: t('全部') },
        { value: 1, label: t('启用') },
        { value: 0, label: t('禁用') },
    ];

    const {
        // range,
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
        // handleupdateRange,
        getData,
    } = useList<Request_API.PaymentTypeSearchParams, Request_API.PaymentType>({
        params,
        queryMethod: payoutChannelList,
        rangeOptions: ['startTime', 'endTime'],
    });

    const handleStatus = (row: Request_API.PaymentType) => {
        if (!hasPermission('status')) {
            window.$notification?.warning({ title: t('您没有权限。'), duration: 1500 });
            return;
        }
        if (row.channelStatus) {
            const dialog = window.$dialog?.error({
                title: t('提示'),
                content: t('您确定要禁用吗') + '?',
                positiveText: t('确定'),
                negativeText: t('取消'),
                onPositiveClick: async () => {
                    dialog.loading = true;
                    try {
                        await updatePayoutChannel({ params: { ...row, channelStatus: Boolean(!row.channelStatus) ? 1 : 0 } });
                        // row.channelStatus = Boolean(!row.channelStatus);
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
                content: t('您确定要启用吗') + '?',
                positiveText: t('确定'),
                negativeText: t('取消'),
                onPositiveClick: async () => {
                    dialog.loading = true;
                    try {
                        await updatePayoutChannel({ params: { ...row, channelStatus: Boolean(!row.channelStatus) ? 1 : 0 } });
                        // row.channelStatus = Boolean(!row.channelStatus);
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

    const columns: DataTableColumns<Request_API.PaymentType> = [
        {
            title: t('支付厂商'),
            key: 'paymentCompany',
            width: 150,
            align: 'center',
            fixed: 'left',
        },
        {
            title: t('货币类型'),
            key: 'currencyCode',
            width: 150,
            align: 'center',
        },
        {
            title: t('通道名称'),
            key: 'channelName',
            width: 150,
            align: 'center',
        },
        {
            title: t('单笔限额'),
            key: 'individualLimit',
            width: 250,
            align: 'center',
            render(row) {
                return row.singleLimitMinAmount + ' - ' + row.singleLimitMaxAmount;
            },
        },
        {
            title: t('备注信息'),
            key: 'remark',
            width: 300,
            align: 'center',
        },
        {
            title: t('状态'),
            key: 'channelStatus',
            align: 'center',
            width: 150,
            render(row) {
                return (
                    <NSpace justify="center">
                        <NSwitch value={!!row.channelStatus} onUpdateValue={() => handleStatus(row)}>
                            {{ checked: () => t('启用'), unchecked: () => t('禁用') }}
                        </NSwitch>
                    </NSpace>
                );
            },
        },
        {
            title: t('创建人'),
            key: 'createdBy',
            align: 'center',
            width: 200,
            render(row) {
                return row.createdBy ?? '-';
            },
        },
        {
            title: t('创建时间'),
            key: 'createdTime',
            align: 'center',
            width: 200,
        },
        {
            title: t('最后操作人'),
            key: 'updatedBy',
            align: 'center',
            width: 200,
            render(row) {
                return row.updatedBy ?? '-';
            },
        },

        {
            title: t('最后更新时间'),
            key: 'updatedTime',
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
        <n-space inline class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('状态')">
                <n-select class="w-150" v-model:value="params.channelStatus" :options="STATUS" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('货币类型')">
                <n-select
                    class="w-150"
                    v-model:value="params.currencyCode"
                    :options="[{ currencyCode: '', currencyName: t('全部') }, ...currencySelectList]"
                    label-field="currencyName"
                    value-field="currencyCode" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('支付厂商')">
                <CustomInput v-model:value="params.paymentCompany" :placeholder="$t('请输入')" />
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
        </n-space>
        <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" />
        <addEditModal
            v-model:show="showModel"
            @getData="getData"
            :curItemdetail="curItemdetail"
            :payerSelectList="payerSelectList"
            :currencySelectList="currencySelectList" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
