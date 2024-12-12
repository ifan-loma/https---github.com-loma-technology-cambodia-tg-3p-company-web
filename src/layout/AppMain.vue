<script setup lang="ts">
    import { useAppStore } from '@/store';
    const appStore = useAppStore();

    const keepAliveList = ref([
        'AccessStatement',
        'ActivityStatement',
        'BettingRecords',
        'MasterMembershipStatement',
        'DailyProfitAndLoss',
        'MembershipProfitAndLoss',
        'ProfitAndLossOfVenues',
        'AgencyReconcilicationStatements',
        'agentAccountChange',
        'memberAccountChange',
        'renrenAgent',
        'rechargeRecord',
        'abnormalorders',
        'withdrawalRecord',
        'memberCheck',
        'thirdPartyAccount',
        'memberList',
        'teamMemberList',
        'agentList',
        'memberList',
        'gameVenue',
        'gameConfig',
        'category',
        'payerList',
        'payerIcon',
        'whiteList',
        'blackList',
        'operationLog',
        'loginLog',
        'vipConfig',
        'userDeviceLog',
        'promotion',
        'platformConfig',
        'notice',
        'gameCodeWashing',
        'advertise',
        'customService',
        'smsList',
        'smsCode',
        'activityList',
        'activityRecord',
        'activityStatistics',
        'founding',
        'bankCardList',
        'bankList',
        'cryptoCurrencyList',
        'walletAddress',
        'depositBot',
        'user',
        'role',
        'menu',
    ]);
</script>

<template>
    <router-view v-slot="{ Component, route }">
        <keep-alive :include="keepAliveList" v-if="appStore.reloadFlag">
            <component :is="Component" :key="route.path" :class="`${route.name?.toString()}page`" />
        </keep-alive>
    </router-view>
</template>
