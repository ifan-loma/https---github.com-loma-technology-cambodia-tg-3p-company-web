<script lang="ts" setup>
    import {
        firstDepositActivityTemplate,
        inviteFriendsTemplate,
        luckyWheelActivityTemplate,
        redEnvelopeRainTemplate,
        registrationActivityTemplate,
        runningWaterActivityTemplate,
        topupActivityTemplate,
        turnoverActivityTemplate,
    } from './components';

    import { useAcitvityList, useLangLabel } from '@/hooks';

    const { acitvitiesList } = useAcitvityList();
    const { languageList } = useLangLabel();

    const router = useRoute();
    const activityType = ref(Number(router.query.activityType) || '');

    const COMPONENTS = ref({
        1: shallowRef(firstDepositActivityTemplate),
        2: shallowRef(runningWaterActivityTemplate),
        3: shallowRef(turnoverActivityTemplate),
        4: shallowRef(luckyWheelActivityTemplate),
        5: shallowRef(topupActivityTemplate),
        6: shallowRef(registrationActivityTemplate),
        7: shallowRef(redEnvelopeRainTemplate),
        8: shallowRef(inviteFriendsTemplate),
    });

    const computedTabs = computed(() => {
        if (activityType.value) {
            return acitvitiesList.value.filter(tab => tab.activityId === Number(activityType.value));
        } else {
            return acitvitiesList.value;
        }
    });
</script>
<template>
    <CommonPage class="cus-scroll-y wh-full p-10 flex-col">
        <n-space inline class="mb-10" v-if="acitvitiesList.length">
            <n-tabs type="line" animated>
                <n-tab-pane v-for="(tab, index) in computedTabs" :key="index" :name="tab.activityName" :tab="tab.activityName">
                    <component :is="COMPONENTS[tab.activityId]" :languageList="languageList"></component>
                </n-tab-pane>
            </n-tabs>
        </n-space>
    </CommonPage>
</template>
