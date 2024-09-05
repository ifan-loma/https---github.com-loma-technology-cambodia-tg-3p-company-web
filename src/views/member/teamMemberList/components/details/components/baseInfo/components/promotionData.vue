<script lang="ts" setup>
    import { queryPromotionalData } from '@/api';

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
                    userId: props.curItemdetail.userId,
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
    <n-grid x-gap="12" y-gap="20" cols="1 400:2 600:3 800:4" v-else>
        <n-gi>
            <span class="mr-8">{{ $t('total_profit') }}:</span>
            <span>{{ resData.allProfitAmount ?? '-' }}</span>
        </n-gi>
        <n-gi>
            <span class="mr-8">{{ $t('total_valid') }}:</span>
            <span>{{ resData.allBetAmount ?? '-' }}</span>
        </n-gi>
        <n-gi :span="2">
            <span class="mr-8">{{ $t('total_number_of_recharge') }}:</span>
            <span>{{ resData.allChargeNum ?? '-' }}</span>
        </n-gi>
        <n-gi>
            <span class="mr-8">{{ $t('direct_profit') }}:</span>
            <span>{{ resData.directProfitAmount ?? '-' }}</span>
        </n-gi>
        <n-gi>
            <span class="mr-8">{{ $t('direct_valid') }}:</span>
            <span>{{ resData.directBetAmount ?? '-' }}</span>
        </n-gi>
        <n-gi>
            <span class="mr-8">{{ $t('direct_recharge') }}:</span>
            <span>{{ resData.directChargeNum ?? '-' }}</span>
        </n-gi>
        <n-gi>
            <span class="mr-8">{{ $t('direct_betting') }}:</span>
            <span>{{ resData.directBetNum ?? '-' }}</span>
        </n-gi>

        <n-gi>
            <span class="mr-8">{{ $t('subsidiary_profit') }}:</span>
            <span>{{ resData.otherProfitAmount ?? '-' }}</span>
        </n-gi>
        <n-gi>
            <span class="mr-8">{{ $t('subsidiary_valid') }}:</span>
            <span>{{ resData.otherBetAmount ?? '-' }}</span>
        </n-gi>
        <n-gi>
            <span class="mr-8">{{ $t('subsidiary_recharge') }}:</span>
            <span>{{ resData.otherChargeNum ?? '-' }}</span>
        </n-gi>
        <n-gi>
            <span class="mr-8">{{ $t('subsidiary_betting') }}:</span>
            <span>{{ resData.otherBetNum ?? '-' }}</span>
        </n-gi>
    </n-grid>
</template>
