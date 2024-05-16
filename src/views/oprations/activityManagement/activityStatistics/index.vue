<script lang="tsx" setup>
    import { wheelofFortune, competition, firstDeposit, recharge, turnover, freeRegister } from './components';

    import { useAcitvityList } from '@/hooks';

    const { acitvitiesList } = useAcitvityList();
    const activeComponet = ref(1);

    const COMPONENTS = ref({
        1: shallowRef(firstDeposit),
        2: shallowRef(competition),
        3: shallowRef(turnover),
        4: shallowRef(wheelofFortune),
        5: shallowRef(recharge),
        6: shallowRef(freeRegister),
    });

    const change = (val: number) => {
        activeComponet.value = val;
    };
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-tabs type="line" animated :on-update:value="change">
                <n-tab-pane v-for="(tab, index) in acitvitiesList" :key="index" :name="tab.activityId" :tab="tab.activityName"></n-tab-pane>
            </n-tabs>
        </n-space>
        <template v-if="acitvitiesList.length">
            <component :is="COMPONENTS[activeComponet]"></component>
        </template>
    </CommonPage>
</template>

<style lang="scss" scoped></style>
