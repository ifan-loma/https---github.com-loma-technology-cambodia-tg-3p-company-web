<script setup lang="tsx">
    import { queryVirtualCoinList, unbindVirtual } from '@/api';
    import { useList } from '@/hooks';
    import { DataTableColumns, NButton } from 'naive-ui';

    const { t } = useI18n();
    const props = defineProps<{
        curItemdetail: any;
    }>();

    const params = ref({
        memberId: props.curItemdetail.memberId,
    });

    const { dataList, tableLoading, getData } = useList({
        params,
        queryMethod: queryVirtualCoinList,
    });

    const BINDSTATUS = ref({
        0: t('unbound'),
        1: t('bound'),
    });

    const DEFAULTOPTION = ref({
        0: t('no'),
        1: t('yes'),
    });

    const STATUSCOLOR = {
        0: 'error',
        1: 'success',
    };
    const columns: DataTableColumns = [
        {
            title: t('currency'),
            key: 'coinName',
            align: 'center',
        },
        {
            title: t('protocol'),
            key: 'protocols',
            align: 'center',
        },
        {
            title: t('virtual_currency_address'),
            key: 'virtualCoinAddress',
            align: 'center',
        },
        {
            title: t('binding_status'),
            key: 'bindStatus',
            align: 'center',
            render(row: any) {
                return (
                    <div class="flex items-center justify-center">
                        <span class="mr-8">{{ default: () => BINDSTATUS.value[row.bindStatus] }}</span>
                        <NButton text type="info" onClick={() => unbind(row)}>
                            {{ default: () => t('unbind'), icon: () => <TheIcon icon="ant-design:disconnect-outlined" size={14} /> }}
                        </NButton>
                    </div>
                );
            },
        },
        {
            title: t('is_default'),
            key: 'defaultOption',
            align: 'center',
            render(row: any) {
                return (
                    <NButton text type={STATUSCOLOR[row.defaultOption]}>
                        {{ default: () => DEFAULTOPTION.value[row.defaultOption] }}
                    </NButton>
                );
            },
        },
        {
            title: t('Binding_time'),
            key: 'bindingTime',
            align: 'center',
        },
    ];

    const unbind = (row: any) => {
        const dialog = window.$dialog?.error({
            title: t('tip'),
            content: t('This_operation_will_unbind_this_virtual_currency_Do_you_want_to_continue') + '?',
            positiveText: t('confirm_'),
            negativeText: t('cancel'),
            onPositiveClick: async () => {
                dialog.loading = true;
                try {
                    await unbindVirtual({
                        params: {
                            memberId: row.memberId,
                            addressId: row.id,
                        },
                    });
                    window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
                    getData();
                } finally {
                    dialog.loading = false;
                }
            },
        }) as DialogReactive;
    };
</script>
<template>
    <CommonPage class="cus-scroll-y wh-full flex-col">
        <CustomdataTable :loading="tableLoading" :columns="columns" :data="dataList" />
    </CommonPage>
</template>
