<script lang="ts" setup>
    import { dataOverviewVue, trendChartVue, todoListVue } from './components';

    // import { getMerchantlistDropdown } from '@/api';

    // const merchantlist = ref<Request_API.merchantlistDropdownResult[]>([]);

    // const _getMerchantlistDropdown = async () => {
    //     const { datas } = await getMerchantlistDropdown({ params: null });
    //     merchantlist.value = datas;
    // };

    // _getMerchantlistDropdown();
</script>

<template>
    <section class="cus-scroll-y wh-full p-15 flex-col dark:bg-hex-121212">
        <div class="flex items-center ml-10 mb-20">
            <span class="text-16 font-bold">{{ $t('商户名称') }}:</span>
            <n-select class="w-200 ml-20" value="0" />
        </div>
        <dataOverviewVue />
        <trendChartVue />
        <todoListVue />
    </section>
</template>

<style lang="scss" scoped></style>
