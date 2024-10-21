<script lang="ts" setup>
    import { baseInfo, dataOverviewVue, trendChartVue } from './components';
    const dataOverviewVueRef = ref<InstanceType<typeof dataOverviewVue>>();
    const trendChartVueRef = ref<InstanceType<typeof trendChartVue>>();
</script>

<template>
    <section class="cus-scroll-y wh-full p-10 flex-col dark:bg-hex-121212">
        <baseInfo />
        <dataOverviewVue ref="dataOverviewVueRef" />
        <trendChartVue ref="trendChartVueRef" />
    </section>
</template>
