<script lang="tsx" setup>
    defineProps<{
        curItemdetail: any;
    }>();

    import AccountBalance from './components/AccountBalance.vue';
    import baseInfo from './components/baseinfo.vue';
    import fundingInfo from './components/fundingInfo.vue';
    import promotionData from './components/promotionData.vue';

    const fundingInfoRef = ref();
    const getData = () => {
        fundingInfoRef.value.getData();
    };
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
            <TheIcon icon="ep:promotion" class="mr-4"></TheIcon>
            <div>{{ $t('promotion_data') }}</div>
        </div>
        <promotionData :curItemdetail="curItemdetail" />
        <n-divider />
        <div class="font-700 mb-15 flex items-center">
            <TheIcon icon="icon-park-outline:funds" class="mr-4"></TheIcon>
            <div>{{ $t('fund_information') }}</div>
        </div>
        <fundingInfo ref="fundingInfoRef" :curItemdetail="curItemdetail" />
        <n-divider />
        <div class="font-700 mb-15 flex items-center">
            <TheIcon icon="material-symbols:account-balance-wallet-outline" class="mr-4"></TheIcon>
            <div>{{ $t('Account_balance') }}</div>
        </div>
        <AccountBalance :curItemdetail="curItemdetail" @getData="getData" />
    </CommonPage>
</template>
