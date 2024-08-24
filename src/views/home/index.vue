<script lang="ts" setup>
    import { useMerchantsList, useLoading } from '@/hooks';
    import { dataOverviewVue, trendChartVue } from './components';

    const merchantId = ref<number | string>('');

    const { t } = useI18n();
    const dataOverviewVueRef = ref<InstanceType<typeof dataOverviewVue>>();
    const trendChartVueRef = ref<InstanceType<typeof trendChartVue>>();

    const { merchantList, loading: merchantloading } = useMerchantsList();
    const { loading, setLoading } = useLoading();
    const { loading: resetloading, setLoading: setResetLoading } = useLoading();

    const merchantNameOptions = computed(() => {
        return [{ merchantName: t('全部'), id: '' }, ...merchantList.value];
    });

    const _handleQuery = async () => {
        try {
            setLoading(true);
            // await Promise.all([dataOverviewVueRef.value?.getData(), trendChartVueRef.value?.getData()]);
            await Promise.all([dataOverviewVueRef.value?.getData()]);
        } finally {
            setLoading(false);
        }
    };

    const _handleReset = () => {
        merchantId.value = '';
        nextTick(async () => {
            try {
                setResetLoading(true);
                // await Promise.all([dataOverviewVueRef.value?.getData(), trendChartVueRef.value?.getData()]);
                await Promise.all([dataOverviewVueRef.value?.getData()]);
            } finally {
                setResetLoading(false);
            }
        });
    };
</script>

<template>
    <section class="cus-scroll-y wh-full p-10 flex-col dark:bg-hex-121212">
        <n-card class="rounded-10 mb-10" size="small">
            <n-space class="flex items-center ml-10">
                <span class="text-16 font-bold">{{ $t('商户名称') }}:</span>
                <n-select
                    v-model:value="merchantId"
                    class="w-200"
                    :loading="merchantloading"
                    label-field="merchantName"
                    value-field="id"
                    filterable
                    :options="merchantNameOptions"
                    clearable />
                <n-button type="success" v-auth="'game:gameConfig:query'" @click="_handleQuery" :loading="loading">
                    <template #icon>
                        <TheIcon icon="ant-design:search-outlined" />
                    </template>
                    {{ $t('查询') }}
                </n-button>
                <n-button type="warning" @click="_handleReset" :loading="resetloading">
                    <template #icon>
                        <TheIcon icon="ant-design:reload-outlined" />
                    </template>
                    {{ $t('重置') }}
                </n-button>
            </n-space>
        </n-card>
        <dataOverviewVue :merchantId="merchantId" ref="dataOverviewVueRef" />
        <trendChartVue :merchantId="merchantId" ref="trendChartVueRef" />
    </section>
</template>

<style lang="scss" scoped></style>
