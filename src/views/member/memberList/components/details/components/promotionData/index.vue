<script lang="ts" setup>
    import { queryPromotionalData } from '~/src/api';

    const props = defineProps<{
        curItemdetail: any;
    }>();

    const resData = ref<any>({});

    const loading = ref(false);
    const getData = async () => {
        loading.value = true;
        try {
            const { datas } = await queryPromotionalData({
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
    <div v-if="loading" class="text-center mt-60">
        <TheIcon icon="svg-spinners:bars-scale" :size="50" color="green"></TheIcon>
    </div>
    <n-grid x-gap="12" y-gap="12" :cols="3" v-else>
        <n-gi>
            <span class="mr-8">{{ $t('账号') }}:</span>
            <span>{{ resData.account ?? '-' }}</span>
        </n-gi>
        <n-gi>
            <span class="mr-8">{{ $t('全部分润/佣金收入') }}:</span>
            <span>{{ resData.allProfitAmount ?? '-' }}</span>
        </n-gi>
        <n-gi>
            <span class="mr-8">{{ $t('全部有效投注/总业绩') }}:</span>
            <span>{{ resData.allBetAmount ?? '-' }}</span>
        </n-gi>
        <n-gi>
            <span class="mr-8">{{ $t('全部充值人数') }}:</span>
            <span>{{ resData.allChargeNum ?? '-' }}</span>
        </n-gi>
        <n-gi>
            <span class="mr-8">{{ $t('直属分润/佣金收入') }}:</span>
            <span>{{ resData.directProfitAmount ?? '-' }}</span>
        </n-gi>
        <n-gi>
            <span class="mr-8">{{ $t('直属有效投注/总业绩') }}:</span>
            <span>{{ resData.directBetAmount ?? '-' }}</span>
        </n-gi>
        <n-gi>
            <span class="mr-8">{{ $t('直属投注人数') }}:</span>
            <span>{{ resData.directBetNum ?? '-' }}</span>
        </n-gi>
        <n-gi>
            <span class="mr-8">{{ $t('直属充值人数') }}:</span>
            <span>{{ resData.directChargeNum ?? '-' }}</span>
        </n-gi>
        <n-gi>
            <span class="mr-8">{{ $t('附属分润/佣金收入') }}:</span>
            <span>{{ resData.otherProfitAmount ?? '-' }}</span>
        </n-gi>
        <n-gi>
            <span class="mr-8">{{ $t('附属有效投注/总业绩') }}:</span>
            <span>{{ resData.otherBetAmount ?? '-' }}</span>
        </n-gi>
        <n-gi>
            <span class="mr-8">{{ $t('附属投注人数') }}:</span>
            <span>{{ resData.otherBetNum ?? '-' }}</span>
        </n-gi>
        <n-gi>
            <span class="mr-8">{{ $t('附属充值人数') }}:</span>
            <span>{{ resData.otherChargeNum ?? '-' }}</span>
        </n-gi>
    </n-grid>
</template>
