<!--
 * @Description: 
 * @Author: Disha
 * @Date: 2024-06-10 09:57:52
 * @LastEditors: Disha
 * @LastEditTime: 2024-07-03 15:57:20
 * @FilePath: \kk-merchant-web-vue\src\views\memberManagement\memberCheck\components\memberCheckByBank.vue
-->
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
        { title: t('持卡人姓名'), key: 'cardholderName', align: 'center', width: 150 },
        { title: t('银行卡号'), key: 'cardNumber', align: 'center', width: 200 },
        { title: t('银行名称'), key: 'banks', align: 'center', width: 150 },
        {
            title: t('默认卡片'),
            key: 'defaultOption',
            align: 'center',
            width: 100,
            fixed: 'right',
            render(row: any) {
                return row.defaultOption === 1 ? t('是') : t('否');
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
