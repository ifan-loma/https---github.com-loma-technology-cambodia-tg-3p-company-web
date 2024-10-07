<script lang="ts" setup>
    import { queryFundingInfo } from '@/api';
    const props = defineProps<{
        curItemdetail: any;
    }>();

    const resData = ref<any>({} as any);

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

    defineExpose({
        getData,
    });
    onMounted(() => {
        getData();
    });
</script>

<template>
    <div v-if="loading" class="text-center mt-60">
        <TheIcon icon="svg-spinners:bars-scale" :size="50" color="green"></TheIcon>
    </div>
    <n-grid x-gap="12" y-gap="20" cols="1 400:2 600:3 800:4" v-else>
        <n-gi>
            <span class="mr-8">{{ $t('center_balance') }}:</span>
            <span>{{ resData.centerBalance ?? '-' }}</span>
        </n-gi>
        <n-gi>
            <span class="mr-8">{{ $t('pending_wash') }}:</span>
            <span>{{ resData.pendingCashbackAmount ?? '-' }}</span>
        </n-gi>
        <n-gi>
            <span class="mr-8">{{ $t('remaining_betting') }}:</span>
            <span>{{ resData.remainingTurnover ?? '-' }}</span>
        </n-gi>
        <n-gi>
            <span class="mr-8">{{ $t('withdrawable_amount') }}:</span>
            <span>{{ resData.withdrawalAmount ?? '-' }}</span>
        </n-gi>
        <!-- <n-gi v-for="(item, index) in resData.walletMap" :key="index">
            <span class="mr-8">{{ item?.split(':')[0] }}:</span>
            <span>{{ item?.split(':')[1] ?? '-' }}</span>
        </n-gi> -->
    </n-grid>
</template>
