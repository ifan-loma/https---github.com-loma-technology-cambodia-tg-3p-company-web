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
            title: t('amount'),
            key: 'amount',
            align: 'center',
        },
        {
            title: t('minimum_required'),
            key: 'requiredBetAmount',
            align: 'center',
        },
        {
            title: t('remaining_turnover_required'),
            key: 'remainingBetAmount',
            align: 'center',
        },
        {
            title: t('completed_turnover'),
            key: 'completeBetAmount',
            align: 'center',
        },
        {
            title: t('turnover_multiplier_'),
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
