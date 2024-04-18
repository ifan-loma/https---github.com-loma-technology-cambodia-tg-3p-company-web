<script lang="tsx" setup>
    import { type DataTableColumns, type DialogReactive, NButton, NSpace, NSwitch } from 'naive-ui';
    import { TheIcon } from '@/components/custom/index';
    import { payerList, updatePayerStatus } from '@/api';
    import { useList, usePayerSelectList } from '@/hooks';
    import usePermission from '@/hooks/usePermission';

    const { hasPermission } = usePermission();

    const { t } = useI18n();

    const params = ref<Request_API.PayerSearchParams>({
        pageNum: 1,
        pageSize: 20,
        payerId: '',
        depositStatus: '',
        withdrawalStatus: '',
        merchantCode: '',
        startTime: '',
        endTime: '',
    });

    const STATUS = [
        { value: '', label: t('全部') },
        { value: false, label: t('禁用') },
        { value: true, label: t('启用') },
    ];

    const { payerSelectList } = usePayerSelectList();

    const { dataList, tableLoading, searchLoading, resetLoading, pagination, handleQuery, handleReset, getData } = useList<
        Request_API.PayerSearchParams,
        Request_API.Payer
    >({
        params,
        queryMethod: payerList,
        rangeOptions: ['startTime', 'endTime'],
    });

    const handleStatus = (row: Request_API.Payer, type: keyof Request_API.PayerSearchParams) => {
        if (type.toString() === 'withdrawalStatus' && !hasPermission('withdrawalStatus')) {
            window.$notification?.warning({ title: t('您没有权限。'), duration: 1500 });
            return;
        }
        if (type.toString() === 'depositStatus' && !hasPermission('depositStatus')) {
            window.$notification?.warning({ title: t('您没有权限。'), duration: 1500 });
            return;
        }
        if (row[type]) {
            const dialog = window.$dialog?.error({
                title: t('提示'),
                content: t('您确定要禁用吗'),
                positiveText: t('确定'),
                negativeText: t('取消'),
                onPositiveClick: async () => {
                    dialog.loading = true;
                    const params = { id: row.id };
                    params[type] = Boolean(!row[type]);
                    try {
                        await updatePayerStatus({ params });
                        getData();
                        // row[type] = Boolean(!row[type]);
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
                        const params = { id: row.id };
                        params[type] = Boolean(!row[type]);
                        await updatePayerStatus({ params });
                        // row[type] = Boolean(!row[type]);
                        getData();
                        window.$notification?.success({ title: t('操作成功'), duration: 1000 });
                    } finally {
                        dialog.loading = false;
                    }
                },
            }) as DialogReactive;
        }
    };

    const columns: DataTableColumns<Request_API.Payer> = [
        {
            title: t('支付商'),
            key: 'payerName',
            align: 'center',
            width: 150,
            fixed: 'left',
        },
        {
            title: t('商户号'),
            key: 'merchantCode',
            width: 150,
            align: 'center',
        },
        {
            title: t('存款状态'),
            key: 'depositStatus',
            align: 'center',
            width: 100,
            render(row) {
                return (
                    <NSpace justify="center">
                        <NSwitch value={!!row.depositStatus} onUpdateValue={() => handleStatus(row, 'depositStatus')}>
                            {{ checked: () => t('启用'), unchecked: () => t('禁用') }}
                        </NSwitch>
                    </NSpace>
                );
            },
        },
        {
            title: t('提款状态'),
            key: 'withdrawalStatus',
            align: 'center',
            width: 100,
            render(row) {
                return (
                    <NSpace justify="center">
                        <NSwitch value={!!row.withdrawalStatus} onUpdateValue={() => handleStatus(row, 'withdrawalStatus')}>
                            {{ checked: () => t('启用'), unchecked: () => t('禁用') }}
                        </NSwitch>
                    </NSpace>
                );
            },
        },

        {
            title: t('最后操作人'),
            key: 'lastOperation',
            align: 'center',
            width: 150,
        },
        {
            title: t('最后更新时间'),
            key: 'lastOperationTime',
            align: 'center',
            width: 200,
        },
    ];
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('支付商')">
                <n-select
                    class="w-150"
                    v-model:value="params.payerId"
                    :options="[{ id: '', payerName: $t('全部') }, ...payerSelectList]"
                    label-field="payerName"
                    value-field="id" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('存款状态')">
                <n-select class="w-150" v-model:value="params.depositStatus" :options="STATUS" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('提款状态')">
                <n-select class="w-150" v-model:value="params.withdrawalStatus" :options="STATUS" />
            </n-form-item>
            <n-form-item :label="$t('商户号')" label-placement="left" :show-feedback="false">
                <CustomInput v-model:value="params.merchantCode" :placeholder="$t('请输入')" />
            </n-form-item>
            <!-- <n-form-item :label="$t('更新时间')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="daterange"
                    :start-placeholder="$t('开始日期')"
                    :end-placeholder="$t('结束日期')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item> -->
            <n-button type="primary" @click="handleQuery" :loading="searchLoading" v-auth="'query'">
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
        </n-space>
        <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
