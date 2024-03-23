<script lang="ts" setup>
    import turnoverActivityTemplate from '../turnoverActivityTemplate/index.vue';
    import firstDepositActivityTemplate from '../firstDepositActivityTemplate/index.vue';
    import runningWaterActivityTemplate from '../runningWaterActivityTemplate/index.vue';
    import luckyWheelActivityTemplate from '../luckyWheelActivityTemplate/index.vue';
    import topupActivityTemplate from '../topupActivityTemplate/index.vue';
    import registrationActivityTemplate from '../registrationActivityTemplate/index.vue';
    import { useActiveActivities } from '@/hooks';

    const { activeActivities } = useActiveActivities();
    const router = useRoute();
    const activityType = ref(Number(router.query.activityType) || '');

    const { t } = useI18n();
    const tabs = ref([
        {
            label: t('幸运转盘The Lucky Wheel'),
            component: luckyWheelActivityTemplate,
            name: 'luckyWheelActivityTemplate',
            activityId: 2,
            activityType: 4,
        },
        { label: t('充值送top-up bonus'), component: topupActivityTemplate, name: 'topupActivityTemplate', activityId: 13, activityType: 5 },
        {
            label: t('注册送registration bonus '),
            component: registrationActivityTemplate,
            name: 'registrationActivityTemplate',
            activityId: 3,
            activityType: 6,
        },
        {
            label: t('首存活动first deposit activity '),
            component: firstDepositActivityTemplate,
            name: 'firstDepositActivityTemplate',
            activityId: 10,
            activityType: 1,
        },
        {
            label: t('单一api竞赛活动turnover '),
            component: turnoverActivityTemplate,
            name: 'turnoverActivityTemplate',
            activityId: 11,
            activityType: 3,
        },
        {
            label: t('单一api流水活动runningWater '),
            component: runningWaterActivityTemplate,
            name: 'runningWaterActivityTemplate',
            activityId: 12,
            activityType: 2,
        },
    ]);

    watch(activeActivities, () => {
        const filteredTabs = tabs.value.filter(tab => activeActivities.value.some(activity => activity.activityId === tab.activityId));
        if (activityType.value) tabs.value = filteredTabs.filter(tab => tab.activityType === Number(activityType.value));
        else tabs.value = filteredTabs;
    });
    // watch(activityType, (newVal, oldVal) => {
    //     if (newVal) {
    //         tabs.value = tabs.value.filter(tab => tab.activityType === Number(newVal));
    //     }
    // });
</script>
<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-tabs type="line" animated v-model:value="activityType">
                <n-tab-pane v-for="(tab, index) in tabs" :key="index" :name="tab.activityType" :tab="tab.label">
                    <component :is="tab.component"></component>
                </n-tab-pane>
            </n-tabs>
        </n-space>
    </CommonPage>
</template>
<style lang="scss" scoped></style>
