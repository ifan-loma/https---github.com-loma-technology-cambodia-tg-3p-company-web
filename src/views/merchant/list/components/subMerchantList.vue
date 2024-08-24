<script lang="tsx" setup>
    import { getfindAllMerchant, putMerchantupdateStatus } from '@/api';
    import { useCustomModal, useList, usePermission } from '@/hooks';
    import { DialogReactive, NButton, NSwitch, NTag, NText, type DataTableColumns } from 'naive-ui';

    interface Props {
        show: boolean;
        parent: Request_API.merchantListRes;
        currencyList: Request_API.allCurrenciesRes[];
        roleList: any[];
        merchantList: Partial<Request_API.merchantNameAndCodeRes>[];
    }

    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }

    const props = defineProps<Props>();

    const emit = defineEmits<Emits>();

    const { t } = useI18n();
    const { title, showModal } = useCustomModal(props, emit, {
        title: [t('下级商户列表')],
    });

    const { hasPermission } = usePermission();

    const status = [
        { value: '', label: t('全部') },
        { value: 1, label: t('启用') },
        { value: 0, label: t('禁用') },
    ];

    const params = ref<any>({
        pageNum: 1,
        pageSize: 20,
        creationTimeFrom: '',
        creationTimeTo: '',
        isEnabled: '', //商户状态(1:开启,0:禁用)
        merchantName: '', //商户名称
        merchantCode: '', //商户编码 Merchant code
        parentMerchantId: props.parent?.merchantId,
    });

    const { range, dataList, tableLoading, searchLoading, resetLoading, pagination, handleQuery, handleReset, getData, handleupdateRange } = useList<
        Request_API.merchantListParams,
        Request_API.merchantListRes | Request_API.MerchantCompleteDataRes
    >({
        params,
        isInit: false,
        queryMethod: getfindAllMerchant,
        rangeOptions: ['creationTimeFrom', 'creationTimeTo'],
    });

    const columns: DataTableColumns<Request_API.merchantListRes> = [
        {
            title: t('商户名称'),
            key: 'merchantName',
            align: 'center',
        },
        {
            title: t('商户编码'),
            key: 'merchantCode',
            align: 'center',
        },
        {
            title: t('商户初始账号'),
            key: 'merchantAccount',
            align: 'center',
        },
        {
            title: t('下级商户'),
            key: 'downMerchantNumber',
            align: 'center',
            width: 120,
            render(row) {
                return row.isCreateSubMerchant ? <NText type="info">{row.downMerchantNumber}</NText> : '-';
            },
        },
        {
            title: t('商户角色'),
            key: 'merchantAccount',
            align: 'center',
            render(row) {
                return row.roleName ? (
                    <NTag size="small" round type="warning" class="mr-6 mb-6">
                        {row.roleName}
                    </NTag>
                ) : (
                    '-'
                );
            },
        },
        {
            title: t('支持语言'),
            key: 'languageList',
            align: 'center',
            ellipsis: {
                tooltip: true,
            },
            render(row) {
                return row.languageList
                    ?.filter((item: any) => item.languageName)
                    .map(item => (
                        <span key={item.languageCode} class="mr-4 text-12">
                            {item.languageName},
                        </span>
                    ));
            },
        },
        {
            title: t('币种'),
            key: 'currency',
            align: 'center',
            render(row) {
                const item = props.currencyList.filter((item: any) => item.currencyId === row.currencyId)[0];
                return item ? (
                    <NTag round size="small" type="success" class="mr-6 mb-6">
                        {item.currencyName}
                    </NTag>
                ) : (
                    '-'
                );
            },
        },
        {
            title: t('商户状态'),
            key: 'isEnabled',
            align: 'center',
            render(row) {
                return hasPermission('merchantList:merchantStatus') ? (
                    <NSwitch value={Boolean(row.isEnabled)} onUpdateValue={() => handleStatus(row)}>
                        {{ checked: () => t('开启'), unchecked: () => t('禁用') }}
                    </NSwitch>
                ) : (
                    <NButton text color={row.isEnabled ? '#18A058' : '#d03050'}>
                        {{ default: () => (row.isEnabled ? t('开启') : t('禁用')) }}
                    </NButton>
                );
            },
        },
        {
            title: t('会员人数'),
            key: 'noOfMember',
            align: 'center',
        },
        {
            title: t('创建时间'),
            key: 'createdTime',
            align: 'center',
            fixed: 'right',
        },
    ];

    //商户状态编辑
    const handleStatus = (row: Request_API.merchantListRes) => {
        const text = row.isEnabled ? t('确定要禁用该商户吗') + '?' : t('确定要启用该商户吗') + '?';

        const type = row.isEnabled ? 'error' : 'success';

        const dialog = window.$dialog?.create({
            type,
            title: t('提示'),
            content: text,
            positiveText: t('确定'),
            negativeText: t('取消'),
            onPositiveClick: async () => {
                dialog.loading = true;
                try {
                    await putMerchantupdateStatus({ params: { merchantId: row.id, isEnabled: Boolean(!row.isEnabled) ? 1 : 0 } });
                    row.isEnabled = Boolean(!row.isEnabled);
                    window.$notification?.success({ title: t('操作成功'), duration: 1000 });
                } finally {
                    dialog.loading = false;
                    row.loading = false;
                }
            },
        }) as DialogReactive;
    };

    watch(
        () => props.show,
        val => {
            if (val) params.value.parentMerchantId = props.parent?.merchantId;
            dataList.value = [];
            getData();
        },
    );
</script>
<template>
    <CustomModal v-model:show="showModal" class="w-90% h-90vh" :title="title" :hidenfooter="true">
        <n-space vertical class="mb-10">
            <n-space inline>
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('商户名称')">
                    <n-input v-model:value="params.merchantName" :placeholder="$t('商户名称')" clearable class="!w-160"></n-input>
                </n-form-item>
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('商户编码')">
                    <n-input v-model:value="params.merchantCode" :placeholder="$t('商户编码')" clearable class="!w-160"></n-input>
                </n-form-item>
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('商户状态')">
                    <n-select class="w-150" v-model:value="params.isEnabled" :options="status" />
                </n-form-item>
                <n-form-item :label="$t('创建时间')" label-placement="left" :show-feedback="false">
                    <n-date-picker
                        v-model:value="range"
                        type="daterange"
                        :start-placeholder="$t('开始日期')"
                        :end-placeholder="$t('结束日期')"
                        @update:formatted-value="handleupdateRange" />
                </n-form-item>
                <n-button type="success" @click="handleQuery" :loading="searchLoading" v-auth="'query'">
                    <template #icon>
                        <TheIcon icon="ant-design:search-outlined" />
                    </template>
                    {{ $t('查询') }}
                </n-button>
                <n-button @click="handleReset" type="warning" :loading="resetLoading" v-auth="'query'">
                    <template #icon>
                        <TheIcon icon="ant-design:reload-outlined" />
                    </template>
                    {{ $t('重置') }}
                </n-button>
            </n-space>
        </n-space>
        <CustomdataTable :pagination="pagination" :loading="tableLoading" class="h-85%" :columns="columns" :data="dataList"></CustomdataTable>
    </CustomModal>
</template>
