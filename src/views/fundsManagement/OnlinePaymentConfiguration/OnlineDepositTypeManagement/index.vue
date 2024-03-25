<script lang="tsx" setup>
    import { type DataTableColumns, type DialogReactive, NButton, NSpace, NSwitch } from 'naive-ui';
    import { TheIcon, IconButton } from '@/components/custom/index';
    import { addEditModal } from './components';
    import { onlineDepositTypeList, changeStatusOfOnlineDepositType } from '@/api';
    import { useList, usePaymentChannelSelectList, usePayerSelectList, useCurrencySelectList, usePaymentTypeSelectList } from '@/hooks';

    const { t } = useI18n();

    const { paymentChannelSelectList } = usePaymentChannelSelectList();
    const { payerSelectList } = usePayerSelectList();
    const { currencySelectList } = useCurrencySelectList();
    const { paymentTypeSelectList } = usePaymentTypeSelectList();

    const params = ref<Request_API.PaymentTypeSearchParams>({
        pageNum: 1,
        pageSize: 20,
        paymentTypeId: '',
        paymentType: '',
        paymentChannelId: '',
        currencyId: '',
        status: '',
        vendorId: '',
        vendorName: '',
        channelName: '',
        startTime: '',
        endTime: '',
    });

    const STATUS = [
        { value: '', label: t('全部') },
        { value: 1, label: t('启用') },
        { value: 0, label: t('禁用') },
    ];

    const PAYMENT_Channel = [
        { value: '', label: t('全部') },
        { value: 0, label: t('paymentChannel0') },
        { value: 1, label: t('paymentChannel2') },
    ];

    const SUPPORT_CURRENCY = [
        { value: '', label: t('全部') },
        { value: 0, label: t('currency0') },
        { value: 1, label: t('currency1') },
    ];

    // const PAYMENT_VENDORS = [
    //     { value: '', label: t('全部') },
    //     { value: 0, label: t('vendor0') },
    //     { value: 1, label: t('vendor1') },
    // ];

    const PAYMENT_TYPE = [
        { value: '', label: t('全部') },
        { value: 0, label: t('paymentType0') },
        { value: 1, label: t('paymentType1') },
    ];

    const {
        range,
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
        handleupdateRange,
        getData,
    } = useList<Request_API.PaymentTypeSearchParams, Request_API.PaymentType>({
        params,
        queryMethod: onlineDepositTypeList,
        rangeOptions: ['startTime', 'endTime'],
    });

    const handleStatus = (row: Request_API.PaymentType) => {
        // if (!hasPermission('edit')) {
        //     window.$message?.warning(t('您没有权限'));
        //     return;
        // }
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
                        await changeStatusOfOnlineDepositType({ params: { id: row.id, status: Boolean(!row.status) } });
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
                        await changeStatusOfOnlineDepositType({ params: { id: row.id, status: Boolean(!row.status) } });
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
            title: t('存款类型'),
            key: 'depositType',
            align: 'center',
            width: 150,
            fixed: 'left',
        },
        {
            title: t('显示名称'),
            key: 'displayName',
            width: 150,
            align: 'center',
        },
        {
            title: t('货币类型'),
            key: 'currency',
            width: 150,
            align: 'center',
        },
        {
            title: t('排序'),
            key: 'sort',
            width: 150,
            align: 'center',
        },
        {
            title: t('角标'),
            key: 'superscript',
            width: 150,
            align: 'center',
        },
        {
            title: t('存款页签'),
            key: 'depositPageSignature',
            width: 150,
            align: 'center',
        },
        {
            title: t('状态'),
            key: 'status',
            align: 'center',
            width: 100,
            render(row) {
                return (
                    <NSpace justify="center">
                        <div>{!!row.status ? t('启用') : t('禁用')}</div>
                        <NSwitch value={!!row.status} onUpdateValue={() => handleStatus(row)} />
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
            width: 150,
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
                <n-select class="w-150" v-model:value="params.status" :options="STATUS" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('支付通道')">
                <n-select
                    class="w-150"
                    v-model:value="params.paymentChannelId"
                    :options="[{ id: '', channelName: t('全部') }, ...paymentChannelSelectList].push()"
                    label-field="channelName"
                    value-field="id" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('支持币种')">
                <n-select
                    class="w-150"
                    v-model:value="params.currencyId"
                    :options="[{ id: '', currencyName: t('全部') }, ...currencySelectList]"
                    label-field="currencyName"
                    value-field="id" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('支付厂商')">
                <n-select
                    class="w-150"
                    v-model:value="params.vendorId"
                    :options="[{ id: '', payerName: t('全部') }, ...payerSelectList]"
                    label-field="payerName"
                    value-field="id" />
            </n-form-item>
            <n-form-item :label="$t('通道名称')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.channelName" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('支付类型')">
                <n-select
                    class="w-150"
                    v-model:value="params.paymentTypeId"
                    :options="[{ id: '', payerName: t('全部') }, ...paymentTypeSelectList]"
                    label-field="payerName"
                    value-field="id" />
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
            <n-button @click="handleReset" type="primary" :loading="resetLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('重置') }}
            </n-button>
            <n-button type="info" @click="handleShowModal()" v-auth="'add'">
                <template #icon>
                    <TheIcon icon="ant-design:plus-circle-outlined" :size="16" />
                </template>
                {{ $t('新增线上存款类型') }}
            </n-button>
        </n-space>
        <CustomdataTable
            fixedWidth
            :pagination="pagination"
            :single-line="false"
            :loading="tableLoading"
            :columns="columns"
            :data="dataList"
            :remote="true" />
        <addEditModal v-model:show="showModel" @getData="getData" :curItemdetail="curItemdetail" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
