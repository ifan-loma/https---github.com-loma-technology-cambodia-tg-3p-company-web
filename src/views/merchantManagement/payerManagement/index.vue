<script lang="tsx" setup>
    import { type DataTableColumns, NButton, NSpace, NSwitch } from 'naive-ui';
    import { TheIcon, IconButton } from '@/components/custom/index';
    import { addEditModal } from './components';
    import { useList, usePayerList } from '@/hooks';
    import { getfindAllPayer, postupdatePayerStatus } from '@/api';

    const { t } = useI18n();

    const params = ref<Request_API.payerParams>({
        payerName: '',
        payerCode: '',
        businessType: null,
        status: '',
    });

    const {
        curItemdetail,
        showModel,
        dataList,
        tableLoading,
        searchLoading,
        resetLoading,

        handleQuery,
        handleReset,
        handleShowModal,
        getData,
    } = useList<Request_API.payerParams, Request_API.findAllPayerRes>({
        params,
        queryMethod: getfindAllPayer,
    });

    const STATUS_OPTIONS = [
        {
            label: t('全部'),
            value: '',
        },
        {
            label: t('正常'),
            value: 1,
        },
        {
            label: t('停用'),
            value: 0,
        },
    ];

    const { payerList } = usePayerList();

    const _payerList = computed(() => {
        payerList.value.forEach(item => {
            item.payerNamevalue = item.payerName;
            item.payerCodevalue = item.payerCode;
        });
        return [
            {
                payerName: t('全部'),
                payerNamevalue: '',
                payerCode: t('全部'),
                payerCodevalue: '',
            },
            ...payerList.value,
        ];
    });

    const handleStatus = async rowData => {
        rowData.loading = true;
        try {
            await postupdatePayerStatus({ params: { id: rowData.id, status: Number(!rowData.status) } });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            rowData.status = !rowData.status;
        } finally {
            rowData.loading = false;
        }
    };

    const columns: DataTableColumns<Request_API.findAllPayerRes> = [
        {
            title: t('支付商'),
            key: 'payerName',
            align: 'center',
            width: 150,
            fixed: 'left',
        },
        {
            title: t('支付商编码'),
            key: 'payerCode',
            align: 'center',
            width: 150,
        },
        {
            title: t('业务类型'),
            key: 'languageListVos',
            width: 200,
            align: 'center',
        },
        {
            title: t('支付商状态'),
            key: 'status',
            align: 'center',
            width: 100,
            render(row) {
                return (
                    <NSwitch
                        value={row.status}
                        loading={row.loading}
                        onUpdateValue={() => {
                            handleStatus(row);
                        }}
                    />
                );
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
            title: t('描述'),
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
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('支付商')">
                <n-select class="w-180" v-model:value="params.payerName" :options="_payerList" label-field="payerName" value-field="payerNamevalue" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('支付商编码')">
                <n-select class="w-180" v-model:value="params.payerCode" :options="_payerList" label-field="payerCode" value-field="payerCodevalue" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('业务类型')">
                <n-select class="w-180" v-model:value="params.businessType" :options="[]" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('支付商状态')">
                <n-select class="w-180" v-model:value="params.status" :options="STATUS_OPTIONS" />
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
        </n-space>
        <CustomdataTable fixedWidth :loading="tableLoading" :columns="columns" :data="dataList" />
        <addEditModal v-model:show="showModel" :curItemdetail="curItemdetail" @getData="getData" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
