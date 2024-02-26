<script lang="tsx" setup>
    import { type DataTableColumns, NButton, NSpace, NTag } from 'naive-ui';
    import TheIcon from '@/components/custom/TheIcon.vue';
    import { useList, useMerchantsList } from '@/hooks';
    import { postViewCurrencyMapping } from '@/api';

    const { t } = useI18n();

    const params = ref<Request_API.viewCurrencyMappingParams>({
        pageNum: 1,
        pageSize: 20,
        merchantId: null,
    });

    const { dataList, tableLoading, searchLoading, resetLoading, handleQuery, handleReset } = useList<
        Request_API.viewCurrencyMappingParams,
        Request_API.viewCurrencyMappingRes
    >({
        params,
        queryMethod: postViewCurrencyMapping,
    });

    const { merchantList } = useMerchantsList();

    const columns: DataTableColumns<Request_API.viewCurrencyMappingRes> = [
        {
            title: t('商户名称'),
            key: 'merchantName',
            align: 'center',
            width: 200,
        },
        {
            title: t('货币种类'),
            key: 'currencyName',
            align: 'center',
            width: 150,
            render(row) {
                return row.currencyListVos.map(item => (
                    <NTag type="success" key={item.currencyId} class="mr-6 mb-6">
                        {item.currencyName}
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
    ];
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('商户名称')">
                <n-select class="w-180" v-model:value="params.merchantId" :options="merchantList" label-field="merchantName" value-field="id" />
            </n-form-item>
            <n-button class="mr-2" color="#149f63" @click="handleQuery" :loading="searchLoading">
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
            <!-- <n-button type="info" @click="handleShowModal()">
                <template #icon>
                    <TheIcon icon="ant-design:plus-circle-outlined" />
                </template>
                {{ $t('新增') }}
            </n-button> -->
            <n-button @click="$router.push('/merchantManagement/currencyManagement')" type="primary">
                <template #icon>
                    <TheIcon icon="ant-design:setting-filled" />
                </template>
                {{ $t('币种管理') }}
            </n-button>
        </n-space>
        <CustomdataTable fixedWidth :single-line="false" :loading="tableLoading" :columns="columns" :data="dataList" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
