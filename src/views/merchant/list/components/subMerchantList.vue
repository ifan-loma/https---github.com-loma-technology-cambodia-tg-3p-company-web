<script lang="tsx" setup>
    import { getfindAllMerchant, putMerchantupdateStatus } from '@/api';
    import { useCustomModal, useList, usePermission } from '@/hooks';
    import { DialogReactive, NAvatar, NButton, NSwitch, NTag, NText, type DataTableColumns } from 'naive-ui';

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
        title: [t('subordinate_merchant_list')],
    });

    const { hasPermission } = usePermission();

    const status = [
        { value: '', label: t('all') },
        { value: 1, label: t('enable') },
        { value: 0, label: t('disable') },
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
            title: t('Sub_merchant_name'),
            key: 'merchantName',
            align: 'center',
            fixed: 'left',
        },
        {
            title: t('merchant_code_'),
            key: 'merchantCode',
            align: 'center',
        },
        {
            title: t('merchant_initial'),
            key: 'merchantAccount',
            align: 'center',
        },
        {
            title: t('subordinate_merchant'),
            key: 'downMerchantNumber',
            align: 'center',
            width: 120,
            render(row) {
                return row.isCreateSubMerchant ? <NText type="info">{row.downMerchantNumber}</NText> : '-';
            },
        },
        {
            title: t('merchant_role'),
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
            title: t('supported_languages'),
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
            title: t('currency'),
            key: 'currency',
            align: 'center',
            width: 100,
            render(row: any) {
                const item = props.currencyList.filter((item: any) => item.currencyId === row.currencyId)[0];
                return item ? (
                    <NButton text>
                        {{ default: () => item.currencyName, icon: () => <NAvatar src={item.currencyIcon} size={16} round></NAvatar> }}
                    </NButton>
                ) : (
                    '--'
                );
            },
        },
        {
            title: t('merchant_status'),
            key: 'isEnabled',
            align: 'center',
            render(row) {
                return hasPermission('merchantList:merchantStatus') ? (
                    <NSwitch value={Boolean(row.isEnabled)} onUpdateValue={() => handleStatus(row)}>
                        {{ checked: () => t('open'), unchecked: () => t('disable') }}
                    </NSwitch>
                ) : (
                    <NButton text color={row.isEnabled ? '#18A058' : '#d03050'}>
                        {{ default: () => (row.isEnabled ? t('open') : t('disable')) }}
                    </NButton>
                );
            },
        },
        {
            title: t('number_of_members'),
            key: 'noOfMember',
            align: 'center',
        },
        {
            title: t('creation_time'),
            key: 'createdTime',
            align: 'center',
            fixed: 'right',
        },
    ];

    //商户状态编辑
    const handleStatus = (row: Request_API.merchantListRes) => {
        const text = row.isEnabled ? t('are_you_sure_you_want_to_disable') + '?' : t('are_you_sure_you_want_to_enable') + '?';

        const type = row.isEnabled ? 'error' : 'success';

        const dialog = window.$dialog?.create({
            type,
            title: t('tip'),
            content: text,
            positiveText: t('confirm_'),
            negativeText: t('cancel'),
            onPositiveClick: async () => {
                dialog.loading = true;
                try {
                    await putMerchantupdateStatus({ params: { merchantId: row.id, isEnabled: Boolean(!row.isEnabled) ? 1 : 0 } });
                    row.isEnabled = Boolean(!row.isEnabled);
                    window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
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
    <n-drawer v-model:show="showModal" width="80%" :mask-closable="false">
        <n-drawer-content :title="title" closable>
            <n-space vertical class="mb-10">
                <n-space inline>
                    <n-form-item :label="$t('creation_time')" label-placement="left" :show-feedback="false">
                        <n-date-picker
                            v-model:value="range"
                            type="datetimerange"
                            :default-time="['00:00:00', '23:59:59']"
                            :start-placeholder="$t('start_date')"
                            :end-placeholder="$t('end_date')"
                            @update:formatted-value="handleupdateRange" />
                    </n-form-item>
                    <n-form-item label-placement="left" :show-feedback="false" :label="$t('Sub_merchant_name')">
                        <n-input v-model:value="params.merchantName" :placeholder="$t('Sub_merchant_name')" clearable class="!w-160"></n-input>
                    </n-form-item>
                    <n-form-item label-placement="left" :show-feedback="false" :label="$t('merchant_code_')">
                        <n-input v-model:value="params.merchantCode" :placeholder="$t('merchant_code_')" clearable class="!w-160"></n-input>
                    </n-form-item>
                    <n-form-item label-placement="left" :show-feedback="false" :label="$t('merchant_status')">
                        <n-select class="w-150" v-model:value="params.isEnabled" :options="status" />
                    </n-form-item>

                    <n-button type="info" @click="handleQuery" :loading="searchLoading" v-auth="'query'">
                        <template #icon>
                            <TheIcon icon="ant-design:search-outlined" />
                        </template>
                        {{ $t('query') }}
                    </n-button>
                    <n-button @click="handleReset" type="warning" :loading="resetLoading" v-auth="'query'">
                        <template #icon>
                            <TheIcon icon="ant-design:reload-outlined" />
                        </template>
                        {{ $t('reset') }}
                    </n-button>
                </n-space>
            </n-space>
            <CustomdataTable :pagination="pagination" :loading="tableLoading" class="h-85%" :columns="columns" :data="dataList"></CustomdataTable>
        </n-drawer-content>
    </n-drawer>
</template>
