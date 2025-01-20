<script lang="tsx" setup>
    import { useAcitvityList } from '@/hooks';
    import {
        competitions,
        firstDeposit,
        freeRegister,
        inviteFriends,
        recharge,
        redEnvelopeRain,
        turnover,
        wheelofFortune,
        luckyWheelNoLogin,
    } from './components';

    defineOptions({
        name: 'activityRecord',
    });

    const { acitvitiesList } = useAcitvityList();

    const activeComponet = ref(8);

    const COMPONENTS = ref({
        1: shallowRef(firstDeposit),
        2: shallowRef(competitions),
        3: shallowRef(turnover),
        4: shallowRef(wheelofFortune),
        5: shallowRef(recharge),
        6: shallowRef(freeRegister),
        7: shallowRef(redEnvelopeRain),
        8: shallowRef(inviteFriends),
        9: shallowRef(luckyWheelNoLogin),
    });

    const change = (val: number) => {
        activeComponet.value = val;
    };
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-10 flex-col">
        <n-space inline>
            <n-tabs type="line" animated :on-update:value="change" :value="activeComponet">
                <n-tab-pane v-for="(tab, index) in acitvitiesList" :key="index" :name="tab.activityId" :tab="tab.activityName"></n-tab-pane>
            </n-tabs>
        </n-space>
        <template v-if="acitvitiesList.length">
            <component :is="COMPONENTS[activeComponet]"></component>
        </template>
    </CommonPage>
</template>
