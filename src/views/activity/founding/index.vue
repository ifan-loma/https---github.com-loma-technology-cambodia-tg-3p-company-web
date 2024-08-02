<!--
 * @Author: your name
 * @Date: 2024-07-31 14:39:36
 * @LastEditors: your name
 * @LastEditTime: 2024-07-31 20:08:45
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\activity\founding\index.vue
-->
<script lang="ts" setup>
    import {
        firstDepositActivityTemplate,
        luckyWheelActivityTemplate,
        registrationActivityTemplate,
        runningWaterActivityTemplate,
        topupActivityTemplate,
        turnoverActivityTemplate,
    } from './components';

    import { useAcitvityList } from '@/hooks';

    const { acitvitiesList } = useAcitvityList();

    const router = useRoute();
    const activityType = ref(Number(router.query.activityType) || '');

    const COMPONENTS = ref({
        1: shallowRef(firstDepositActivityTemplate),
        2: shallowRef(runningWaterActivityTemplate),
        3: shallowRef(turnoverActivityTemplate),
        4: shallowRef(luckyWheelActivityTemplate),
        5: shallowRef(topupActivityTemplate),
        6: shallowRef(registrationActivityTemplate),
    });

    const { t } = useI18n();
    const tabs = ref([
        {
            label: t('首存活动first deposit activity '),
            component: shallowRef(firstDepositActivityTemplate),
            name: 'firstDepositActivityTemplate',
            activityType: 1,
        },
        {
            label: t('幸运转盘The Lucky Wheel'),
            component: luckyWheelActivityTemplate,
            name: 'luckyWheelActivityTemplate',
            activityType: 4,
        },
        {
            label: t('充值送top-up bonus'),
            component: shallowRef(topupActivityTemplate),
            name: 'topupActivityTemplate',
            activityType: 5,
        },
        {
            label: t('注册送registration bonus '),
            component: shallowRef(registrationActivityTemplate),
            name: 'registrationActivityTemplate',
            activityType: 6,
        },

        {
            label: t('单一api竞赛活动turnover '),
            component: shallowRef(turnoverActivityTemplate),
            name: 'turnoverActivityTemplate',
            activityType: 3,
        },
        {
            label: t('单一api流水活动runningWater '),
            component: shallowRef(runningWaterActivityTemplate),
            name: 'runningWaterActivityTemplate',
            activityType: 2,
        },
    ]);

    const computedTabs = computed(() =>
        activityType.value ? acitvitiesList.value.filter(tab => tab.activityId === Number(activityType.value)) : acitvitiesList.value,
    );
</script>
<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10" v-if="acitvitiesList.length">
            <n-tabs type="line" animated>
                <n-tab-pane v-for="(tab, index) in computedTabs" :key="index" :name="tab.activityName" :tab="tab.activityName">
                    <component :is="COMPONENTS[tab.activityId]"></component>
                </n-tab-pane>
            </n-tabs>
        </n-space>
    </CommonPage>
</template>
<style lang="scss" scoped></style>
