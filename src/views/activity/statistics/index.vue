<script lang="tsx" setup>
    import {
        competitions,
        firstDeposit,
        inviteFriends,
        redEnvelopeRain,
        registrationActivity,
        topupActivity,
        turnover,
        wheelofFortune,
        luckyWheelNoLogin,
    } from './components';

    import { useAcitvityList } from '@/hooks';

    defineOptions({
        name: 'activityStatistics',
    });

    const { acitvitiesList } = useAcitvityList();
    const activeComponet = ref(8);

    const COMPONENTS = ref({
        1: shallowRef(firstDeposit),
        2: shallowRef(competitions),
        3: shallowRef(turnover),
        4: shallowRef(wheelofFortune),
        5: shallowRef(topupActivity),
        6: shallowRef(registrationActivity),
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
                <n-tab-pane
                    v-for="(tab, index) in acitvitiesList.filter(v => v.activityId !== 9)"
                    :key="index"
                    :name="tab.activityId"
                    :tab="tab.activityName"></n-tab-pane>
            </n-tabs>
        </n-space>
        <template v-if="acitvitiesList.length">
            <component :is="COMPONENTS[activeComponet]"></component>
        </template>
    </CommonPage>
</template>
