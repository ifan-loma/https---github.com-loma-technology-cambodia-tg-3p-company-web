<!--
 * @Author: your name
 * @Date: 2024-03-29 17:10:54
 * @LastEditors: your name
 * @LastEditTime: 2024-03-29 18:49:10
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\memberManagement\memberListDetails\components\memberBankList\index.vue
-->
<script setup lang="ts">
    import { queryMemberBankList } from '@/api';
    import { useList } from '@/hooks';
    import { useRoute } from 'vue-router';

    const route = useRoute();
    const { t } = useI18n();

    interface paramsType {
        memberAccount: string;
    }
    const params = ref({
        memberAccount: route.params.id.toString(),
    });

    const { dataList, tableLoading, getData } = useList<paramsType, Request_API.memberBankRes[]>({
        params,
        queryMethod: queryMemberBankList,
    });
    const createColumns = () => {
        return [
            { title: t('持卡人姓名'), key: 'cardholderName', align: 'center' },
            { title: t('银行'), key: 'accountOpeningBank', align: 'center' },
            { title: t('银行卡号'), key: 'cardNumber', align: 'center' },
            { title: t('开户支行'), key: 'basicAgent', align: 'center' },
            { title: t('是否默认'), key: 'defaultOption', align: 'center' },
            { title: t('最后更新时间'), key: 'bindingTime', align: 'center' },
            { title: t('状态'), key: 'bindStatus', align: 'center' },
            { title: t('操作'), align: 'center' },
        ];
    };
    const columns = createColumns();

    onMounted(() => {
        getData();
    });
</script>
<template>
    <n-descriptions :title="$t('银行卡列表')">
        <n-descriptions-item>
            <n-data-table fixedWidth :loading="tableLoading" :columns="columns" :data="dataList" bordered :single-line="false" />
        </n-descriptions-item>
    </n-descriptions>
</template>
