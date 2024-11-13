<!--
 * @Author: your name
 * @Date: 2024-03-29 17:10:54
 * @LastEditors: your name
 * @LastEditTime: 2024-04-13 15:23:31
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\memberManagement\memberListDetails\components\coinAddressList\index.vue
-->
<script setup lang="tsx">
    import { queryVirtualCoinList } from '@/api';
    import { useList } from '@/hooks';
    import { DataTableColumns, NButton } from 'naive-ui';

    const { t } = useI18n();
    const props = defineProps<{
        curItemdetail: any;
    }>();

    const params = ref({
        memberId: props.curItemdetail.memberId,
    });

    const { dataList, tableLoading } = useList({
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
            key: 'currency',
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
                    <NButton text type={STATUSCOLOR[row.bindStatus]}>
                        {{ default: () => BINDSTATUS.value[row.bindStatus] }}
                    </NButton>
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
            title: t('update_time'),
            key: 'lastUpdateTime',
            align: 'center',
        },
    ];
</script>
<template>
    <CommonPage class="cus-scroll-y wh-full flex-col">
        <CustomdataTable :loading="tableLoading" :columns="columns" :data="dataList" />
    </CommonPage>
</template>
