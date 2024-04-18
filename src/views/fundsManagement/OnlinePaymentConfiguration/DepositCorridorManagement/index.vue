<script lang="tsx" setup>
    import { type DataTableColumns, type DialogReactive, NButton, NSpace, NSwitch } from 'naive-ui';
    import { TheIcon, IconButton } from '@/components/custom/index';
    import { addEditModal } from './components';
    import { depositChannelList, editDepositChannelStatus } from '@/api';
    import {
        useList,
        usePaymentChannelSelectList,
        usePayerSelectList,
        useCurrencySelectList,
        // usePaymentTypeSelectList,
        useDepositTypeSelectList,
        useDepositChannelSelectList,
    } from '@/hooks';

    const { t } = useI18n();

    const { paymentChannelSelectList } = usePaymentChannelSelectList();
    const { depositChannelSelectList } = useDepositChannelSelectList();
    const { payerSelectList } = usePayerSelectList();
    const { currencySelectList } = useCurrencySelectList();
    // const { paymentTypeSelectList } = usePaymentTypeSelectList();
    const { depositTypeSelectList } = useDepositTypeSelectList();
    import usePermission from '@/hooks/usePermission';

    const { hasPermission } = usePermission();

    const params = ref<Request_API.PaymentTypeSearchParams>({
        pageNum: 1,
        pageSize: 20,
        status: '',
        paymentType: '',
        paymentChannelId: '',
        depositChannelId: '',
        currencyId: '',
        channelName: '',
        vendorName: '',
    });

    const STATUS = [
        { value: '', label: t('全部') },
        { value: 1, label: t('启用') },
        { value: 0, label: t('禁用') },
    ];

    const DEPOSIT_CHANNEL = ref<Request_API.PaymentType[]>([]);

    watch(
        () => depositChannelSelectList.value,
        val => {
            if (val.length > 0) {
                DEPOSIT_CHANNEL.value = val;
            }
        },
        { immediate: true },
    );

    // watch(
    //     () => params.value.paymentType,
    //     paymentType => {
    //         if (!Number.isInteger(paymentType)) {
    //             console.log('change paymentType', paymentType, depositChannelSelectList.value);
    //             DEPOSIT_CHANNEL.value = depositChannelSelectList.value;
    //         } else {
    //             DEPOSIT_CHANNEL.value = depositChannelSelectList.value.filter(item => item.paymentType === paymentType);
    //         }
    //         params.value.paymentChannelId = '';
    //     },
    //     { immediate: true },
    // );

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
        queryMethod: depositChannelList,
        rangeOptions: ['startTime', 'endTime'],
    });

    const handleStatus = (row: Request_API.PaymentType) => {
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
                        await editDepositChannelStatus({ params: { id: row.id, status: Boolean(!row.status) } });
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
                content: t('您确定要启用吗') + '?',
                positiveText: t('确定'),
                negativeText: t('取消'),
                onPositiveClick: async () => {
                    dialog.loading = true;
                    try {
                        await editDepositChannelStatus({ params: { id: row.id, status: Boolean(!row.status) } });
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

    const columns: DataTableColumns<Request_API.PaymentType> = [
        {
            title: t('货币类型'),
            key: 'currency',
            width: 200,
            align: 'center',
            fixed: 'left',
        },
        {
            title: t('支付厂商'),
            key: 'paymentVendor',
            width: 200,
            align: 'center',
        },
        {
            title: t('存款类型'),
            key: 'depositName',
            align: 'center',
            width: 150,
        },
        {
            title: t('通道名称'),
            key: 'channelName',
            width: 200,
            align: 'center',
        },

        {
            title: t('排序'),
            key: 'sort',
            width: 100,
            align: 'center',
        },

        {
            title: t('单笔限额'),
            key: 'individualLimit',
            width: 200,
            align: 'center',
            render(row) {
                return row.individualMin + ' - ' + row.individualMax;
            },
        },
        {
            title: t('备注信息'),
            key: 'remarks',
            width: 300,
            align: 'center',
            ellipsis: {
                tooltip: true,
            },
        },
        {
            title: t('状态'),
            key: 'status',
            align: 'center',
            width: 150,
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
            key: 'lastOperation',
            align: 'center',
            width: 200,
        },

        {
            title: t('最后更新时间'),
            key: 'lastOperationTime',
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
                <n-select class="w-150" v-model:value="params.status" :options="STATUS" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('支付通道')">
                <n-select
                    class="w-150"
                    v-model:value="params.paymentChannelId"
                    :options="[{ id: '', channelName: t('全部') }, ...DEPOSIT_CHANNEL]"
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
                <CustomInput v-model:value="params.vendorName" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-form-item :label="$t('通道名称')" label-placement="left" :show-feedback="false">
                <CustomInput v-model:value="params.channelName" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('支付类型')">
                <n-select
                    class="w-150"
                    v-model:value="params.paymentType"
                    :options="[{ id: '', displayName: t('全部') }, ...depositTypeSelectList]"
                    label-field="displayName"
                    value-field="id" />
            </n-form-item>
        </n-space>
        <n-space inline class="mb-10">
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
            :paymentChannelSelectList="paymentChannelSelectList"
            :payerSelectList="payerSelectList"
            :currencySelectList="currencySelectList"
            :depositTypeSelectList="depositTypeSelectList" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
