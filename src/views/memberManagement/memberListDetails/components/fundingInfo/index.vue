<!--
 * @Author: your name
 * @Date: 2024-03-04 14:04:07
 * @LastEditors: your name
 * @LastEditTime: 2024-03-29 18:00:04
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\memberManagement\memberListDetails\components\fundingInfo\index.vue
-->
<script lang="ts" setup>
    import { queryBaseInfo } from '@/api';
    import { useRoute } from 'vue-router';

    const route = useRoute();

    const baseInfoData = ref<Request_API.baseInfoTypeRes>({} as any);

    const getData = async () => {
        const { datas } = await queryBaseInfo({
            params: {
                memberAccount: route.params.id,
            },
        });
        baseInfoData.value = datas;
    };

    onMounted(() => {
        getData();
    });
</script>

<template>
    <n-descriptions label-placement="left" :title="$t('资金信息')" bordered :column="3">
        <n-descriptions-item :label="$t('中心余额')">{{ baseInfoData.registerTime ?? '--' }}</n-descriptions-item>
        <n-descriptions-item :label="$t('待领取洗码')">{{ baseInfoData.memberAccount ?? '--' }}</n-descriptions-item>
        <n-descriptions-item :label="$t('剩余打码量')">{{ baseInfoData.registeredIP ?? '--' }}</n-descriptions-item>
        <n-descriptions-item :label="$t('可提款金额')">
            {{ baseInfoData.phoneCode ?? '--' }}{{ baseInfoData.phoneNumber ?? '--' }}
        </n-descriptions-item>
        <n-descriptions-item :label="$t('WM真人Liv')">{{ baseInfoData.email ?? '--' }}</n-descriptions-item>
        <n-descriptions-item :label="$t('AG真人')">{{ baseInfoData.registeredDomain ?? '--' }}</n-descriptions-item>
    </n-descriptions>
</template>

<style lang="scss" scoped></style>
