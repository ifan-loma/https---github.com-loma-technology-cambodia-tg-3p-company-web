<script setup lang="ts">
    import { queryBank } from '@/api';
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
        queryMethod: queryBank,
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
    <CommonPage class="wh-full">
        <CustomdataTable :loading="tableLoading" :columns="columns" :data="dataList" />
    </CommonPage>
</template>
