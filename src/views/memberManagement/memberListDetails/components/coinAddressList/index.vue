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
    import { useRoute } from 'vue-router';

    const route = useRoute();
    const { t } = useI18n();

    interface paramsType {
        memberId: string;
    }
    const params = ref({
        memberId: route.params.id.toString(),
    });

    const { dataList, tableLoading } = useList<paramsType, any>({
        params,
        queryMethod: queryVirtualCoinList,
    });
    const createColumns = () => {
        return [
            { title: t('币种'), key: 'cardholderName', align: 'center' },
            { title: t('协议'), key: 'accountOpeningBank', align: 'center' },
            { title: t('虚拟币地址'), key: 'cardNumber', align: 'center' },
            { title: t('是否默认'), key: 'basicAgent', align: 'center' },
            { title: t('最后更新时间'), key: 'defaultOption', align: 'center' },
            { title: t('状态'), key: 'bindStatus', align: 'center' },
            { title: t('操作'), align: 'center' },
        ];
    };
    const columns = createColumns();
</script>
<template>
    <n-descriptions :title="$t('虚拟币地址列表')">
        <n-descriptions-item>
            <n-data-table :loading="tableLoading" :columns="columns" :data="dataList" bordered />
        </n-descriptions-item>
    </n-descriptions>
</template>
