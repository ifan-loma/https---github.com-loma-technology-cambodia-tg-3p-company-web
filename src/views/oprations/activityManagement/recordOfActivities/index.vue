<script lang="tsx" setup>
    import { wheelofFortune, competition, firstDeposit, recharge, turnover, freeRegister } from './components';
    const { t } = useI18n();
    const activeComponet = ref(0);

    const tabs = [
        { name: 'wheelofFortune', label: t('幸运转盘'), content: wheelofFortune },
        { name: 'recharge', label: t('充值送'), content: recharge },
        { name: 'freeRegister', label: t('注册送'), content: freeRegister },
        { name: 'firstDeposit', label: t('首存活动'), content: firstDeposit },
        { name: 'turnover', label: t('流水送'), content: turnover },
        { name: 'competition', label: t('竞赛'), content: competition },
    ];

    const change = (val: number) => {
        activeComponet.value = val;
    };
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-tabs type="line" animated :on-update:value="change">
                <n-tab-pane v-for="(tab, index) in tabs" :key="index" :name="index" :tab="tab.label"></n-tab-pane>
            </n-tabs>
        </n-space>
        <component :is="tabs[activeComponet].content"></component>
    </CommonPage>
</template>

<style lang="scss" scoped></style>
