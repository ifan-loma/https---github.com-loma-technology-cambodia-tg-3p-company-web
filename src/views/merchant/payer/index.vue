<script lang="tsx" setup>
    import { getBusinessTypeList, getfindAllPayer, postPayerProviderEdit, postupdatePayerStatus } from '@/api';
    import { IconButton, TheIcon } from '@/components/custom/index';
    import { useList, usePayerList, usePermission } from '@/hooks';
    import { NAvatar, NButton, NSpace, NSwitch, type DataTableColumns } from 'naive-ui';
    import { addEditModal } from './components';

    const { t } = useI18n();

    const { hasPermission } = usePermission();

    const params = ref<Request_API.payerParams>({
        pageNum: 1,
        pageSize: 20,
        id: 0, //支付商Id
        bizCode: 0, //支付商业务类型编码
        isEnabled: '', //支付商状态
        payerCode: '', //支付商编码
    });

    const { curItemdetail, showModel, dataList, tableLoading, searchLoading, resetLoading, handleQuery, handleReset, handleShowModal, getData } =
        useList<Request_API.payerParams, Request_API.findAllPayerRes>({
            params,
            queryMethod: getfindAllPayer,
        });

    const STATUS_OPTIONS = ref<any[]>([
        {
            label: t('全部'),
            value: '',
        },
        {
            label: t('正常'),
            value: true,
        },
        {
            label: t('禁用'),
            value: false,
        },
    ]);

    const { payerList } = usePayerList();

    const _payerList = computed(() => {
        payerList.value.forEach(item => {
            item.payerNamevalue = item.payerName;
            item.payerCodevalue = item.payerCode;
        });
        return [
            {
                id: 0,
                payerName: t('全部'),
                payerNamevalue: '',
                payerCode: t('全部'),
                payerCodevalue: '',
            },
            ...payerList.value,
        ];
    });

    //业务类型shu
    const businessTypeList = ref<any[]>([
        {
            bizName: t('全部'),
            bizCode: 0,
        },
    ]);

    const handleStatus = async (rowData: any) => {
        rowData.loading = true;
        try {
            await postupdatePayerStatus({ params: { id: rowData.id, isEnabled: !rowData.isEnabled } });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            rowData.isEnabled = !rowData.isEnabled;
        } finally {
            rowData.loading = false;
        }
    };

    const columns: DataTableColumns<Request_API.findAllPayerRes> = [
        {
            title: t('支付商'),
            key: 'payerName',
            align: 'center',
            width: 120,
            fixed: 'left',
        },
        {
            title: t('支付商编码'),
            key: 'payerCode',
            align: 'center',
            width: 120,
        },
        {
            title: t('支付商图标'),
            key: 'payerIcon',
            align: 'center',
            width: 150,
            render(row) {
                return <NAvatar src={row.payerIcon} round size={22}></NAvatar>;
            },
        },
        {
            title: t('业务类型'),
            key: 'bizType',
            width: 160,
            align: 'center',
            resizable: true,
            ellipsis: {
                tooltip: true,
            },
        },
        {
            title: t('支付商状态'),
            key: 'isEnabled',
            align: 'center',
            width: 120,
            render(row) {
                return hasPermission('payer:status') ? (
                    <NSwitch value={row.isEnabled} loading={row.loading} onUpdateValue={() => handleStatus(row)}>
                        {{ checked: () => t('启用'), unchecked: () => t('禁用') }}
                    </NSwitch>
                ) : (
                    <NButton text color={row.isEnabled ? '#18A058' : '#d03050'}>
                        {{ default: () => (row.isEnabled ? t('开启') : t('禁用')) }}
                    </NButton>
                );
            },
        },
        {
            title: t('创建人'),
            key: 'createdBy',
            align: 'center',
            width: 140,
        },
        {
            title: t('创建时间'),
            key: 'createdTime',
            align: 'center',
            width: 170,
        },
        {
            title: t('更新人'),
            key: 'updatedBy',
            align: 'center',
            width: 140,
        },
        {
            title: t('更新时间'),
            key: 'updatedTime',
            align: 'center',
            width: 170,
        },
        {
            title: t('描述'),
            key: 'remarks',
            align: 'center',
            width: 160,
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
                        <IconButton
                            text={t('编辑')}
                            icon="ant-design:edit-outlined"
                            type="primary"
                            onClick={() => {
                                getDetails(row.id as number);
                            }}
                            auth="payer:edit"
                        />
                    </NSpace>
                );
            },
        },
    ];

    const getDetails = async (id: number) => {
        try {
            const res = await postPayerProviderEdit(id);
            handleShowModal(res.datas);
        } catch (err) {
            console.error(err);
        }
    };

    const getBusinessType = async () => {
        try {
            const res = await getBusinessTypeList();
            businessTypeList.value = [...businessTypeList.value, ...res.datas];
        } catch (err) {
            console.error(err);
        }
    };
    onBeforeMount(() => {
        getBusinessType();
    });
</script>

<template>
    <CommonPage>
        <n-space class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('支付商')">
                <n-select class="w-180" v-model:value="params.id" :options="_payerList" label-field="payerName" value-field="id" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('支付商编码')">
                <n-select class="w-180" v-model:value="params.payerCode" :options="_payerList" label-field="payerCode" value-field="payerCodevalue" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('业务类型')">
                <n-select class="w-180" v-model:value="params.bizCode" label-field="bizName" value-field="bizCode" :options="businessTypeList" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('支付商状态')">
                <n-select class="w-180" v-model:value="params.isEnabled as string" :options="STATUS_OPTIONS" />
            </n-form-item>
            <n-button type="success" @click="handleQuery" :loading="searchLoading" v-auth="'payer:query'">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" />
                </template>
                {{ $t('查询') }}
            </n-button>
            <n-button @click="handleReset" type="warning" :loading="resetLoading" v-auth="'payer:query'">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" />
                </template>
                {{ $t('重置') }}
            </n-button>
            <n-button type="info" @click="handleShowModal()" v-auth="'payer:add'">
                <template #icon>
                    <TheIcon icon="ant-design:plus-circle-outlined" />
                </template>
                {{ $t('新增') }}
            </n-button>
        </n-space>
        <CustomdataTable :loading="tableLoading" :columns="columns" :data="dataList" />
        <addEditModal v-model:show="showModel" :curItemdetail="curItemdetail" @getData="getData" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
