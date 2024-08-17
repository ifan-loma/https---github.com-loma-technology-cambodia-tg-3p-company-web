<!--
 * @Author: your name
 * @Date: 2024-03-29 17:10:54
 * @LastEditors: your name
 * @LastEditTime: 2024-04-13 15:23:31
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\memberManagement\memberListDetails\components\coinAddressList\index.vue
-->
<script setup lang="ts">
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

    const columns: DataTableColumns = [
        {
            title: t('会员名称'),
            key: 'memberName',
            align: 'center',
        },
        {
            title: t('持卡人姓名'),
            key: 'cardHolderName',
            align: 'center',
        },
        {
            title: t('银行名称'),
            key: 'bankName',
            align: 'center',
        },
        {
            title: t('银行卡号'),
            key: 'cardNumber',
            align: 'center',
        },
        {
            title: t('开户支行'),
            key: 'accountOpeningBank',
            align: 'center',
        },
        {
            title: t('状态'),
            key: 'bindStatus',
            align: 'center',
        },
        {
            title: t('是否默认'),
            key: 'defaultOption',
            align: 'center',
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
