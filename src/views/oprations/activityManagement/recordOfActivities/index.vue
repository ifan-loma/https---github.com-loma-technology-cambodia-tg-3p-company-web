<script lang="tsx" setup>
    import { wheelofFortune, competition, firstDeposit, recharge, turnover, freeRegister } from './components';
    import { useActiveActivities } from '@/hooks';
    const { t } = useI18n();
    const activeComponet = ref(0);
    const { activeActivities } = useActiveActivities();

    const tabs = ref([
        { name: 'wheelofFortune', label: t('幸运转盘'), content: shallowRef(wheelofFortune), activityId: 2, activityType: 4 },
        { name: 'recharge', label: t('充值送'), content: shallowRef(recharge), activityId: 13, activityType: 5 },
        { name: 'freeRegister', label: t('注册送'), content: shallowRef(freeRegister), activityId: 3, activityType: 6 },
        { name: 'firstDeposit', label: t('首存活动'), content: shallowRef(firstDeposit), activityId: 10, activityType: 1 },
        { name: 'turnover', label: t('流水送'), content: shallowRef(turnover), activityId: 11, activityType: 3 },
        { name: 'competition', label: t('竞赛'), content: shallowRef(competition), activityId: 12, activityType: 2 },
    ]);
    const change = (val: number) => {
        activeComponet.value = val;
    };

    watch(activeActivities, () => {
        tabs.value = tabs.value.filter(tab => activeActivities.value.some(activity => activity.activityId === tab.activityId));
    });
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-tabs type="line" animated :on-update:value="change">
                <n-tab-pane v-for="(tab, index) in tabs" :key="index" :name="index" :tab="tab.label"></n-tab-pane>
            </n-tabs>
        </n-space>
        <template v-if="tabs.length">
            <component :is="tabs[activeComponet].content"></component>
        </template>
    </CommonPage>
</template>

<style lang="scss" scoped></style>
