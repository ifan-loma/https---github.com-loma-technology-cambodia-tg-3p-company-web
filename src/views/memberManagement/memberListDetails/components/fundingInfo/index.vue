<!--
 * @Author: your name
 * @Date: 2024-03-04 14:04:07
 * @LastEditors: your name
 * @LastEditTime: 2024-04-13 16:14:32
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\memberManagement\memberListDetails\components\fundingInfo\index.vue
-->
<script lang="ts" setup>
    import { queryFundingInfo } from '@/api';
    import { useRoute } from 'vue-router';

    const route = useRoute();

    const resData = ref<Request_API.fundingInfoTypeRes>({} as any);

    const getData = async () => {
        const { datas } = await queryFundingInfo({
            params: {
                memberId: route.params.id,
            },
        });
        resData.value = datas;
    };

    onMounted(() => {
        getData();
    });
</script>

<template>
    <n-descriptions label-placement="left" :title="$t('资金信息')" bordered :column="3">
        <n-descriptions-item :label="$t('中心余额')">{{ resData.centralBalance ?? '-' }}</n-descriptions-item>
        <n-descriptions-item :label="$t('待领取洗码')">{{ resData.pendingCashbackAmount ?? '-' }}</n-descriptions-item>
        <n-descriptions-item :label="$t('剩余打码量')">{{ resData.remainingTurnoverAmount ?? '-' }}</n-descriptions-item>
        <n-descriptions-item :label="$t('可提款金额')">{{ resData.withdrawAmount ?? '-' }}</n-descriptions-item>
        <n-descriptions-item :label="item?.split(':')[0]" v-for="(item, index) in resData.walletMap" :key="index">
            {{ item?.split(':')[1] ?? '-' }}
        </n-descriptions-item>
    </n-descriptions>
</template>

<style lang="scss" scoped></style>
