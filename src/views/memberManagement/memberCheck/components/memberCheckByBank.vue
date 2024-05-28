<script lang="tsx" setup>
    import { useList } from '@/hooks';
    import { memberCheckByBank } from '@/api';

    import { type DataTableColumns } from 'naive-ui';

    const { t } = useI18n();

    const params = ref<Request_API.memberCheckParams>({
        pageNum: 1,
        pageSize: 20,
        checkValue: '',
    });

    const { tableLoading, pagination, handleQuery, dataList, handleReset, getData } = useList<Request_API.memberCheckParams, any>({
        params,
        queryMethod: memberCheckByBank,
    });

    const createIpColumns: DataTableColumns<Request_API.memberIpCheckRes> = [
        { title: t('会员账号'), key: 'memberAccount', align: 'center', width: 150, fixed: 'left' },
        { title: t('持卡人姓名'), key: 'cardHolderName', align: 'center', width: 150 },
        { title: t('银行卡号'), key: 'bankCardNo', align: 'center', width: 200 },
        { title: t('银行名称'), key: 'bankName', align: 'center', width: 150 },
        {
            title: t('默认卡片'),
            key: 'defaultCardType',
            align: 'center',
            width: 100,
            fixed: 'right',
            render(row: any) {
                return row.defaultCardType === 1 ? t('是') : t('否');
            },
        },
    ];

    defineExpose({
        getData,
        handleQuery,
        handleReset,
    });
</script>

<template>
    <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="createIpColumns" :data="dataList" />
</template>

<style lang="scss" scoped></style>
