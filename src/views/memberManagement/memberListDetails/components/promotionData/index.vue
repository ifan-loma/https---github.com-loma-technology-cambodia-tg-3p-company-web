<!--
 * @Author: your name
 * @Date: 2024-03-04 14:04:07
 * @LastEditors: your name
 * @LastEditTime: 2024-04-13 15:10:36
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\memberManagement\memberListDetails\components\promotionData\index.vue
-->
<script lang="ts" setup>
    import { querPromotionInfo } from '@/api';
    import { useRoute } from 'vue-router';

    const route = useRoute();

    const baseInfoData = ref<Request_API.baseInfoTypeRes>({} as any);

    const getData = async () => {
        const { datas } = await querPromotionInfo({
            params: {
                memberId: route.params.id,
            },
        });
        baseInfoData.value = datas;
    };

    onMounted(() => {
        getData();
    });
</script>

<template>
    <n-descriptions label-placement="left" :title="$t('推广数据')" bordered :column="3">
        <n-descriptions-item :label="$t('直属下线人数')">{{ baseInfoData.registerTime ?? '--' }}</n-descriptions-item>
        <n-descriptions-item :label="$t('附属下线人数')">{{ baseInfoData.memberAccount ?? '--' }}</n-descriptions-item>
        <n-descriptions-item :label="$t('下线累计流水')">{{ baseInfoData.registeredIP ?? '--' }}</n-descriptions-item>
        <n-descriptions-item :label="$t('直属下线流水')">
            {{ baseInfoData.phoneCode ?? '--' }}{{ baseInfoData.phoneNumber ?? '--' }}
        </n-descriptions-item>
        <n-descriptions-item :label="$t('附属下线流水')">{{ baseInfoData.email ?? '--' }}</n-descriptions-item>
        <n-descriptions-item :label="$t('累计获得佣金')">{{ baseInfoData.registeredDomain ?? '--' }}</n-descriptions-item>
        <n-descriptions-item :label="$t('直属下线佣金')">{{ baseInfoData.registeredDomain ?? '--' }}</n-descriptions-item>
        <n-descriptions-item :label="$t('附属下线佣金')">{{ baseInfoData.registeredDomain ?? '--' }}</n-descriptions-item>
    </n-descriptions>
</template>

<style lang="scss" scoped></style>
