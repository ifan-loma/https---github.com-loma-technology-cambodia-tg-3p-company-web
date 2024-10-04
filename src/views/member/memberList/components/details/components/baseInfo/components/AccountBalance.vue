<script lang="ts" setup>
    import { queryUserWalletList } from '@/api';

    const props = defineProps<{
        curItemdetail: any;
    }>();

    const resData = ref<any[]>([]);

    const loading = ref(false);
    const getData = async () => {
        loading.value = true;
        try {
            const { datas } = await queryUserWalletList({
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
    <n-descriptions label-placement="left" bordered :column="3" label-align="center">
        <n-descriptions-item :span="1" v-for="(item, index) in resData" :key="index" :label="item.venueCode">
            <n-space justify="space-between">
                <div>{{ item.balance }}</div>
                <n-space items="center">
                    <n-button text size="small" type="primary">
                        <template #icon>
                            <TheIcon icon="fluent:bin-recycle-20-regular"></TheIcon>
                        </template>
                        {{ $t('One_click_ecycling') }}
                    </n-button>
                    <span>|</span>
                    <n-button text size="small" type="error">
                        <template #icon>
                            <TheIcon icon="solar:refresh-outline"></TheIcon>
                        </template>
                        {{ $t('refresh') }}
                    </n-button>
                </n-space>
            </n-space>
        </n-descriptions-item>
    </n-descriptions>
</template>

<style scoped lang="scss">
    :deep(.n-descriptions-table-header) {
        width: 120px !important;
    }
</style>
