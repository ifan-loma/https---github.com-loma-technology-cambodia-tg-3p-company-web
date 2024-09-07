<script lang="tsx" setup>
    import { queryPayerConfig, queryPayerList, updatePayerStatus } from '@/api';
    import { TheIcon } from '@/components/custom/index';
    import { useList, usePayerList } from '@/hooks';
    import { NAvatar, NButton, NSpace, NSwitch, type DataTableColumns, type DialogReactive } from 'naive-ui';
    import payerConfigModel from './component/payerConfig/index.vue';

    const { t } = useI18n();

    const { payerList } = usePayerList();
    const params = ref({
        pageNum: 1, //Current page | 当前页
        pageSize: 20, //Quantity per page | 每页条数
        payerName: '', //支付商名称 provider name
        payerCode: '', //支付商编码 provider code
        depositStatus: '', //存款状态 deposit status
        withdrawalStatus: '', //提款状态 withdraw status
    });

    const STATUS = [
        { value: '', label: t('all') },
        { value: 0, label: t('disable') },
        { value: 1, label: t('enable') },
    ];

    const { dataList, tableLoading, searchLoading, resetLoading, pagination, handleQuery, handleReset, getData } = useList({
        params,
        queryMethod: queryPayerList,
    });

    const handleStatus = (row: any, paymentType: number) => {
        let content = '';
        let type = '';
        let isEnabled = false;
        if (paymentType === 2) {
            content = row.withdrawalStatus ? t('are_you_sure') : t('are_you');
            type = row.withdrawalStatus ? 'error' : 'success';
            isEnabled = row.withdrawalStatus ? false : true;
        } else {
            content = row.depositStatus ? t('are_you_sure') : t('are_you');
            type = row.depositStatus ? 'error' : 'success';
            isEnabled = row.depositStatus ? false : true;
        }

        const dialog = window.$dialog?.[type]({
            title: t('tip'),
            content: content,
            positiveText: t('confirm_'),
            negativeText: t('cancel'),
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
                    window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
                } finally {
                    dialog.loading = false;
                }
            },
        }) as DialogReactive;
    };

    const PAYMENTTYPE = ref({
        1: t('deposit_'),
        2: t('withdrawal'),
        3: t('deposit_and'),
    });

    const columns: DataTableColumns<Request_API.Payer> = [
        {
            title: t('serial_number'),
            key: 'orderSort',
            align: 'center',
            width: 60,
        },
        {
            title: t('icon'),
            key: 'payerIcon',
            align: 'center',
            width: 120,
            render(row: any) {
                return <NAvatar src={row.payerIcon} round size={22}></NAvatar>;
            },
        },
        {
            title: t('payment_provider'),
            key: 'payerName',
            align: 'center',
        },
        {
            title: t('payment_provider_code'),
            key: 'payerCode',
            align: 'center',
        },
        {
            title: t('supported_types'),
            key: 'paymentType',
            align: 'center',
            render(row: any) {
                return PAYMENTTYPE.value[row.paymentType];
            },
        },
        {
            title: t('deposit_status'),
            key: 'depositStatus',
            align: 'center',
            render(row) {
                return (
                    <NSpace justify="center">
                        <NSwitch value={!!row.depositStatus} onUpdateValue={() => handleStatus(row, 1)}>
                            {{ checked: () => t('enable'), unchecked: () => t('disable') }}
                        </NSwitch>
                    </NSpace>
                );
            },
        },
        {
            title: t('withdrawal_status'),
            key: 'withdrawalStatus',
            align: 'center',
            render(row) {
                return (
                    <NSpace justify="center">
                        <NSwitch value={!!row.withdrawalStatus} onUpdateValue={() => handleStatus(row, 2)}>
                            {{ checked: () => t('enable'), unchecked: () => t('disable') }}
                        </NSwitch>
                    </NSpace>
                );
            },
        },
        {
            title: t('configuration'),
            key: 'smsChannels',
            align: 'center',
            render(row: any) {
                return (
                    <NButton type="primary" size="small" loading={row.loading3} dashed onClick={() => payerConfig(row)}>
                        {{ default: () => t('go_to'), icon: () => <TheIcon icon="icon-park-outline:config" /> }}
                    </NButton>
                );
            },
        },
    ];

    //支付商配置
    const payerShow = ref(false);
    const payerDataList = ref<any[]>([]);
    const providerIds = ref<any[]>([]);
    const payerConfig = (row: any) => {
        providerIds.value = [];
        providerIds.value.push(row.providerId);

        payerDataList.value = [];
        payerDataList.value = payerList.value && payerList.value.filter(item => providerIds.value.includes(item.id));
        providerIds.value &&
            providerIds.value.forEach(async (item: any, index: number) => {
                try {
                    row.loading3 = true;
                    const { datas } = await queryPayerConfig({
                        params: {
                            merchantId: row.merchantId,
                            providerId: item,
                        },
                    });

                    payerDataList.value[index].config = datas;
                    payerDataList.value[index].merchantId = row.merchantId;
                    payerDataList.value[index].loading = row.loading;

                    payerShow.value = true;
                } catch (err) {
                    console.error(err);
                } finally {
                    row.loading3 = false;
                }
            });
    };
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-10 flex-col">
        <n-space inline class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('payment_provider')">
                <n-input v-model:value="params.payerName" :placeholder="$t('payment_provider')" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('payment_provider_code')">
                <n-input v-model:value="params.payerCode" :placeholder="$t('payment_provider_code')" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('deposit_status')">
                <n-select class="w-150" v-model:value="params.depositStatus" :options="STATUS" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('withdrawal_status')">
                <n-select class="w-150" v-model:value="params.withdrawalStatus" :options="STATUS" />
            </n-form-item>
            <n-button type="primary" @click="handleQuery" :loading="searchLoading" v-auth="'query'">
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
        </n-space>
        <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" />
        <payerConfigModel v-model:show="payerShow" :dataList="payerDataList" />
    </CommonPage>
</template>
