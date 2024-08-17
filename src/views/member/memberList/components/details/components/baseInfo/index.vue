<!--
 * @Author: your name
 * @Date: 2024-03-04 14:04:07
 * @LastEditors: your name
 * @LastEditTime: 2024-08-07 17:17:15
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\member\memberList\components\details\components\baseInfo\index.vue
-->
<script lang="ts" setup>
    const props = defineProps<{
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
            <div>{{ $t('基本信息') }}</div>
        </div>
        <baseInfo :curItemdetail="curItemdetail" />
        <n-divider />
        <div class="font-700 mb-15 flex items-center">
            <TheIcon icon="icon-park-outline:funds" class="mr-4"></TheIcon>
            <div>{{ $t('资金信息') }}</div>
        </div>
        <fundingInfo :curItemdetail="curItemdetail" />
        <n-divider />
        <div class="font-700 mb-15 flex items-center">
            <TheIcon icon="ep:promotion" class="mr-4"></TheIcon>
            <div>{{ $t('推广数据') }}</div>
        </div>
        <promotionData :curItemdetail="curItemdetail" />
    </CommonPage>
</template>
