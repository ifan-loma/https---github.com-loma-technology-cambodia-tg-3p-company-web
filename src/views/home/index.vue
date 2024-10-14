<script lang="ts" setup>
    import { useLoading, useMerchantsList } from '@/hooks';
    import { dataOverviewVue, trendChartVue, baseInfo } from './components';

    const merchantId = ref<number | string>('');

    const { t } = useI18n();
    const dataOverviewVueRef = ref<InstanceType<typeof dataOverviewVue>>();
    const trendChartVueRef = ref<InstanceType<typeof trendChartVue>>();

    const { merchantList, loading: merchantloading } = useMerchantsList();
    const { loading, setLoading } = useLoading();
    const { loading: resetloading, setLoading: setResetLoading } = useLoading();

    const merchantNameOptions = computed(() => {
        return [{ merchantName: t('all'), id: '' }, ...merchantList.value];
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
        <baseInfo />
        <dataOverviewVue ref="dataOverviewVueRef" />
        <trendChartVue ref="trendChartVueRef" />
    </section>
</template>
