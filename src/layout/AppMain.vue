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
    ]);
</script>

<template>
    <router-view v-slot="{ Component, route }">
        <keep-alive :include="keepAliveList" v-if="appStore.reloadFlag">
            <component :is="Component" :key="route.path" :class="`${route.name?.toString()}page`" />
        </keep-alive>
    </router-view>
</template>
