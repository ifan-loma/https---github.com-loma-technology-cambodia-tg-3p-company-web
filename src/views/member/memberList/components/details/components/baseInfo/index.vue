<script lang="ts" setup>
    defineProps<{
        curItemdetail: any;
    }>();
    import baseInfo from './components/baseinfo.vue';
    import fundingInfo from './components/fundingInfo.vue';
    import promotionData from './components/promotionData.vue';
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full flex-col">
        <div class="font-700 mb-15 flex items-center">
            <TheIcon icon="ic:outline-info" class="mr-4"></TheIcon>
            <div>{{ $t('basic_information') }}</div>
        </div>
        <baseInfo :curItemdetail="curItemdetail" />
        <n-divider />
        <div class="font-700 mb-15 flex items-center">
            <TheIcon icon="icon-park-outline:funds" class="mr-4"></TheIcon>
            <div>{{ $t('fund_information') }}</div>
        </div>
        <fundingInfo :curItemdetail="curItemdetail" />
        <n-divider />
        <div class="font-700 mb-15 flex items-center">
            <TheIcon icon="ep:promotion" class="mr-4"></TheIcon>
            <div>{{ $t('promotion_data') }}</div>
        </div>
        <promotionData :curItemdetail="curItemdetail" />
    </CommonPage>
</template>
