<script lang="tsx" setup>
    import { payerList, updatePayerStatus } from '@/api';
    import { TheIcon } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import { NButton, NSpace, NSwitch, type DataTableColumns, type DialogReactive } from 'naive-ui';

    const { t } = useI18n();

    const params = ref({
        pageNum: 1, //Current page | 当前页
        pageSize: 20, //Quantity per page | 每页条数
        payerName: '', //支付商名称 provider name
        payerCode: '', //支付商编码 provider code
        depositStatus: '', //存款状态 deposit status
        withdrawalStatus: '', //提款状态 withdraw status
    });

    const STATUS = [
        { value: '', label: t('全部') },
        { value: 0, label: t('禁用') },
        { value: 1, label: t('启用') },
    ];

    const { dataList, tableLoading, searchLoading, resetLoading, pagination, handleQuery, handleReset, getData } = useList({
        params,
        queryMethod: payerList,
    });

    const handleStatus = (row: any, paymentType: number) => {
        let content = '';
        let type = '';
        let isEnabled = false;
        if (paymentType === 2) {
            content = row.withdrawalStatus ? t('您确定要禁用吗') : t('您确定要启用吗');
            type = row.withdrawalStatus ? 'error' : 'success';
            isEnabled = row.withdrawalStatus ? false : true;
        } else {
            content = row.depositStatus ? t('您确定要禁用吗') : t('您确定要启用吗');
            type = row.depositStatus ? 'error' : 'success';
            isEnabled = row.depositStatus ? false : true;
        }

        const dialog = window.$dialog?.[type]({
            title: t('提示'),
            content: content,
            positiveText: t('确定'),
            negativeText: t('取消'),
            onPositiveClick: async () => {
                dialog.loading = true;
                try {
                    await updatePayerStatus({
                        params: {
                            id: row.id,
                            isEnabled: isEnabled,
                            paymentType: paymentType,
                        },
                    });
                    getData();
                    window.$notification?.success({ title: t('操作成功'), duration: 1000 });
                } finally {
                    dialog.loading = false;
                }
            },
        }) as DialogReactive;
    };

    // //支付通道启用/禁用
    // const updateIsEmabled = (row: any) => {
    //     const type = row.isEnabled ? 'error' : 'success';
    //     const tipsMessage = row.isEnabled ? t('此操作将禁用该通道, 是否继续') + '?' : t('此操作将启用该通道, 是否继续') + '?';
    //     const dialog = window.$dialog?.[type]({
    //         title: t('提示'),
    //         content: tipsMessage,
    //         positiveText: t('确定'),
    //         negativeText: t('取消'),
    //         onPositiveClick: async () => {
    //             dialog.loading = true;
    //             try {
    //                 await updatePayChannel({
    //                     params: {
    //                         id: row.id,
    //                         isEnabled: !row.isEnabled,
    //                     },
    //                 });
    //                 getData();
    //                 window.$notification?.success({ title: t('操作成功'), duration: 1000 });
    //             } finally {
    //                 dialog.loading = false;
    //             }
    //         },
    //     }) as DialogReactive;
    // };

    const PAYMENTTYPE = ref({
        1: t('存款'),
        2: t('取款'),
        3: t('存取款'),
    });

    const columns: DataTableColumns<Request_API.Payer> = [
        {
            title: t('序号'),
            key: 'orderSort',
            align: 'center',
            width: 60,
        },
        {
            title: t('支付商名称'),
            key: 'payerName',
            align: 'center',
        },
        {
            title: t('支付商编码'),
            key: 'payerCode',
            align: 'center',
        },
        {
            title: t('支持类型'),
            key: 'paymentType',
            align: 'center',
            render(row: any) {
                return PAYMENTTYPE.value[row.paymentType];
            },
        },

        // {
        //     title: t('通道状态'),
        //     key: 'isEnabled',
        //     align: 'center',
        //     render(row) {
        //         return (
        //             <NSpace justify="center">
        //                 <NSwitch value={!!row.isEnabled} onUpdateValue={() => updateIsEmabled(row)}>
        //                     {{ checked: () => t('启用'), unchecked: () => t('禁用') }}
        //                 </NSwitch>
        //             </NSpace>
        //         );
        //     },
        // },
        {
            title: t('存款状态'),
            key: 'depositStatus',
            align: 'center',
            render(row) {
                return (
                    <NSpace justify="center">
                        <NSwitch value={!!row.depositStatus} onUpdateValue={() => handleStatus(row, 1)}>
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
            render(row) {
                return (
                    <NSpace justify="center">
                        <NSwitch value={!!row.withdrawalStatus} onUpdateValue={() => handleStatus(row, 2)}>
                            {{ checked: () => t('启用'), unchecked: () => t('禁用') }}
                        </NSwitch>
                    </NSpace>
                );
            },
        },
        {
            title: t('配置'),
            key: 'smsChannels',
            align: 'center',
            render(row: any) {
                return (
                    <NButton type="primary" size="small" loading={row.loading2} dashed onClick={() => config(row)}>
                        {{ default: () => t('前往配置') }}
                    </NButton>
                );
            },
        },
    ];

    //支付商配置
    const smsShow = ref(false);
    const smsDataList = ref<any>({});
    const config = (row: any) => {
        smsShow.value = true;
        smsDataList.value = row;
    };
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('支付商名称')">
                <n-input v-model:value="params.payerName" :placeholder="$t('支付商名称')" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('支付商编码')">
                <n-input v-model:value="params.payerCode" :placeholder="$t('支付商编码')" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('存款状态')">
                <n-select class="w-150" v-model:value="params.depositStatus" :options="STATUS" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('提款状态')">
                <n-select class="w-150" v-model:value="params.withdrawalStatus" :options="STATUS" />
            </n-form-item>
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
        <smsConfig v-model:show="smsShow" :dataList="smsDataList" />
    </CommonPage>
</template>
