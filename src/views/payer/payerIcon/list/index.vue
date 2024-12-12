<script lang="tsx" setup>
    import { deletePayerIcon, queryPayerIconList } from '@/api';
    import { TheIcon } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import { NAvatar, NButton, NSpace, type DataTableColumns } from 'naive-ui';
    import editModal from './components/editModal/index.vue';
    defineOptions({
        name: 'payerIcon',
    });

    const { t } = useI18n();

    const params = ref({});

    const { dataList, tableLoading, pagination, getData, curItemdetail, handleMap } = useList({
        params,
        queryMethod: queryPayerIconList,
        handleOptions: [
            {
                event: 'delete',
                asyncFunction: deletePayerIcon,
                text: t('delete_tips'),
                successText: t('operation_successful'),
            },
        ],
    });
    const PAYMENTTYPE = {
        1: t('deposit_'),
        2: t('withdrawal'),
        3: t('deposit_and'),
    };

    const ISENABLED = ref({
        false: t('disable'),
        true: t('enable'),
    });

    const columns: DataTableColumns = [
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
            title: t('payment_type'),
            key: 'paymentType',
            align: 'center',
            render(row: any) {
                return PAYMENTTYPE[row.paymentType];
            },
        },
        {
            title: t('status'),
            key: 'isEnabled',
            align: 'center',
            width: 140,
            render(row: any) {
                return (
                    <NButton secondary size="small" round type={row.isEnabled.toString() === '0' ? 'error' : 'success'}>
                        {{ default: () => ISENABLED.value[row.isEnabled] }}
                    </NButton>
                );
            },
        },
        {
            title: t('remarks'),
            key: 'remarks',
            align: 'center',
        },
        {
            title: t('domain_address'),
            key: 'domainAddress',
            align: 'center',
        },
        {
            title: t('operator'),
            key: 'smsChannels',
            align: 'center',
            width: 160,
            render(row: any) {
                return (
                    <NSpace justify="center">
                        <NButton text type="primary" size="small" loading={row.loading3} dashed onClick={() => addOrEditHandle(row)}>
                            {{ default: () => t('edit'), icon: () => <TheIcon icon="ep:edit" /> }}
                        </NButton>
                        <NButton text type="error" size="small" loading={row.loading4} dashed onClick={() => handleMap.delete(row.id)}>
                            {{
                                default: () => t('delete'),
                                icon: () => <TheIcon icon="ep:delete" />,
                            }}
                        </NButton>
                    </NSpace>
                );
            },
        },
    ];

    const showModel = ref(false);
    const addOrEditHandle = (row: any) => {
        curItemdetail.value = row;
        showModel.value = true;
    };
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-10 flex-col">
        <n-space inline class="mb-10">
            <n-button @click="addOrEditHandle" type="primary">
                <template #icon>
                    <TheIcon icon="ep:circle-plus" :size="16" />
                </template>
                {{ $t('add') }}
            </n-button>
        </n-space>
        <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" />
        <editModal v-model:show="showModel" :curItemdetail="curItemdetail" @getData="getData" />
    </CommonPage>
</template>
