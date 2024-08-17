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
    const props = defineProps<{
        curItemdetail: any;
    }>();

    const resData = ref<Request_API.fundingInfoTypeRes>({} as any);

    const loading = ref(false);
    const getData = async () => {
        loading.value = true;
        try {
            const { datas } = await queryFundingInfo({
                params: {
                    memberId: props.curItemdetail.memberId,
                },
            });
            resData.value = datas;
        } finally {
            loading.value = false;
        }
    };

    onMounted(() => {
        getData();
    });
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full flex-col">
        <div v-if="loading" class="text-center mt-60">
            <TheIcon icon="svg-spinners:bars-scale" :size="50" color="green"></TheIcon>
        </div>
        <n-grid x-gap="12" y-gap="12" :cols="4" v-else>
            <n-gi>
                <span class="mr-8">{{ $t('中心余额') }}:</span>
                <span>{{ resData.centralBalance ?? '-' }}</span>
            </n-gi>
            <n-gi>
                <span class="mr-8">{{ $t('待领取洗码') }}:</span>
                <span>{{ resData.pendingCashbackAmount ?? '-' }}</span>
            </n-gi>
            <n-gi>
                <span class="mr-8">{{ $t('剩余打码量') }}:</span>
                <span>{{ resData.remainingTurnoverAmount ?? '-' }}</span>
            </n-gi>
            <n-gi>
                <span class="mr-8">{{ $t('可提款金额') }}:</span>
                <span>{{ resData.withdrawAmount ?? '-' }}</span>
            </n-gi>
            <n-gi v-for="(item, index) in resData.walletMap" :key="index">
                <span class="mr-8">{{ item?.split(':')[0] }}:</span>
                <span>{{ item?.split(':')[1] ?? '-' }}</span>
            </n-gi>
        </n-grid>
    </CommonPage>
</template>
