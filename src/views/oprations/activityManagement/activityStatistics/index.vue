<script lang="tsx" setup>
    import { wheelofFortune, competition, firstDeposit, recharge, turnover, freeRegister } from './components';

    import { useActivityStore } from '@/store';

    const activityStore = useActivityStore();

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
                <n-tab-pane
                    v-for="(tab, index) in activityStore.getactivityActiveList"
                    :key="index"
                    :name="tab.activityId"
                    :tab="tab.activityName"></n-tab-pane>
            </n-tabs>
        </n-space>
        <template v-if="activityStore.getactivityActiveList.length">
            <component :is="COMPONENTS[activeComponet]"></component>
        </template>
    </CommonPage>
</template>

<style lang="scss" scoped></style>
