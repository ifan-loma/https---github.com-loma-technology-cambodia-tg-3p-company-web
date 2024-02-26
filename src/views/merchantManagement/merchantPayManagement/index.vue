<script lang="tsx" setup>
    import { type DataTableColumns, NButton, NSpace, NTag } from 'naive-ui';
    import { TheIcon, IconButton } from '@/components/custom/index';
    import { addEditModal } from './components';
    import { useList, useMerchantsList, useTopupList, useWithdrawalList } from '@/hooks';
    import { getfindAllPaymentChannel } from '@/api';

    const { t } = useI18n();

    const params = ref<Request_API.viewLanguageMappingParams>({
        merchantId: null,
    });

    const { curItemdetail, showModel, dataList, tableLoading, searchLoading, resetLoading, handleQuery, handleReset, handleShowModal, getData } =
        useList<Request_API.viewLanguageMappingParams, Request_API.FindAllPaymentChannelRes>({
            params,
            queryMethod: getfindAllPaymentChannel,
        });

    const { merchantList } = useMerchantsList();
    const { topupList } = useTopupList();
    const { withdrawalList } = useWithdrawalList();

    const columns: DataTableColumns<Request_API.FindAllPaymentChannelRes> = [
        {
            title: t('商户名称'),
            key: 'merchantId',
            align: 'center',
            fixed: 'left',
            width: 200,
            render(row) {
                return merchantList.value.find((item: any) => item.id === row.merchantId)?.merchantName;
            },
        },
        {
            title: () => {
                return <div class="text-center">{t('充值类型')}</div>;
            },
            key: 'topUps',
            width: 300,
            align: 'left',
            render(row) {
                return row.topUps.map(item => (
                    <NTag type="success" size="small" key={item.topUpName} class="mr-6 mb-6">
                        {item.topUpName}
                    </NTag>
                ));
            },
        },
        {
            title: () => {
                return <div class="text-center">{t('提款类型')}</div>;
            },
            key: 'withdrawals',
            align: 'left',
            width: 300,
            render(row) {
                return row.withdrawals.map(item => (
                    <NTag type="success" size="small" key={item.withdrawalsName} class="mr-6 mb-6">
                        {item.withdrawalsName}
                    </NTag>
                ));
            },
        },
        {
            title: t('创建人'),
            key: 'createdBy',
            align: 'center',
            width: 150,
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
            width: 150,
        },
        {
            title: t('最后操作时间'),
            key: 'updatedTime',
            align: 'center',
            width: 200,
        },
        {
            title: t('备注'),
            key: 'remark',
            align: 'center',
            width: 200,
            ellipsis: {
                tooltip: true,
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
                        <IconButton text={t('编辑')} icon="ant-design:edit-outlined" type="primary" onClick={() => handleShowModal(row)} />
                    </NSpace>
                );
            },
        },
    ];
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('商户名称')">
                <n-select class="w-180" v-model:value="params.merchantId" :options="merchantList" label-field="merchantName" value-field="id" />
            </n-form-item>
            <n-button class="mr-2" type="primary" @click="handleQuery" :loading="searchLoading">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" />
                </template>
                {{ $t('查询') }}
            </n-button>
            <n-button @click="handleReset" type="warning" :loading="resetLoading">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" />
                </template>
                {{ $t('重置') }}
            </n-button>
            <n-button type="info" @click="handleShowModal()">
                <template #icon>
                    <TheIcon icon="ant-design:plus-circle-outlined" />
                </template>
                {{ $t('新增') }}
            </n-button>
            <n-button @click="$router.push('/merchantManagement/payerManagement')" type="primary">
                <template #icon>
                    <TheIcon icon="ant-design:setting-filled" />
                </template>
                {{ $t('支付商管理') }}
            </n-button>
        </n-space>
        <CustomdataTable fixedWidth :loading="tableLoading" :columns="columns" :data="dataList" />
        <addEditModal
            v-model:show="showModel"
            :curItemdetail="curItemdetail"
            @getData="getData"
            :merchantList="merchantList"
            :topupList="topupList"
            :withdrawalList="withdrawalList" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
