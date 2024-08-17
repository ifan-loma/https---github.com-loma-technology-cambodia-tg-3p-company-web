<script setup lang="ts">
    import { DataTableColumns } from 'naive-ui';
    import { getUsersRequiredCaptcha } from '~/src/api';
    import { useList } from '~/src/hooks';

    const { t } = useI18n();
    const props = defineProps<{
        curItemdetail: any;
    }>();

    const params = ref({
        pageNum: 1,
        pageSize: 20,
        memberId: props.curItemdetail.memberId,
    });

    const { dataList, tableLoading, pagination } = useList({
        params,
        queryMethod: getUsersRequiredCaptcha,
    });

    const columns: DataTableColumns = [
        {
            title: t('金额'),
            key: 'amount',
            align: 'center',
        },
        {
            title: t('最少需要打码量'),
            key: 'requiredBetAmount',
            align: 'center',
        },
        {
            title: t('剩余需要打码量'),
            key: 'remainingBetAmount',
            align: 'center',
        },
        {
            title: t('已完成打码量'),
            key: 'completeBetAmount',
            align: 'center',
        },
        {
            title: t('打码倍率'),
            key: 'codingMultiplier',
            align: 'center',
        },
    ];
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full flex-col">
        <CustomdataTable :loading="tableLoading" :columns="columns" :pagination="pagination" :data="dataList" />
    </CommonPage>
</template>
