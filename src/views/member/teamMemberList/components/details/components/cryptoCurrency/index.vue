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
    import { DataTableColumns } from 'naive-ui';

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
        0: t('未绑定'),
        1: t('已绑定'),
    });

    const DEFAULTOPTION = ref({
        0: t('否'),
        1: t('是'),
    });

    const STATUSCOLOR = {
        0: 'error',
        1: 'success',
    };
    const columns: DataTableColumns = [
        {
            title: t('币种'),
            key: 'currency',
            align: 'center',
        },
        {
            title: t('协议'),
            key: 'protocols',
            align: 'center',
        },
        {
            title: t('虚拟币地址'),
            key: 'virtualCoinAddress',
            align: 'center',
        },
        {
            title: t('绑定状态'),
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
            title: t('是否默认'),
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
            title: t('更新时间'),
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
