<script lang="ts" setup>
    import singleApiContestEventTemplate from '../singleApiContestEventTemplate/index.vue';
    import firstDepositDesignatedVenueEventTemplate from '../firstDepositDesignatedVenueEventTemplate/index.vue';
    import streamingSingleApiCampaignTemplates from '../streamingSingleApiCampaignTemplates/index.vue';
    import luckyWheel from '../luckyWheel/index.vue';
    import recharge from '../recharge/index.vue';
    import registration from '../registration/index.vue';
    import { useActiveActivities } from '@/hooks';
    import { getactivityActiveList } from '@/api';

    const { t } = useI18n();
    const { activeActivities } = useActiveActivities();

    const tabs = [
        { label: t('幸运转盘The Lucky Wheel'), component: luckyWheel, name: 'luckyWheel' },
        { label: t('充值送top-up bonus'), component: recharge, name: 'recharge' },
        { label: t('注册送registration bonus '), component: registration, name: 'registration' },
        {
            label: t('首存活动first deposit activity '),
            component: firstDepositDesignatedVenueEventTemplate,
            name: 'firstDepositDesignatedVenueEventTemplate',
        },
        {
            label: t('单一api竞赛活动Single api contest activity '),
            component: singleApiContestEventTemplate,
            name: 'singleApiContestEventTemplate',
        },
        {
            label: t('单一api流水活动Single api statement activity '),
            component: streamingSingleApiCampaignTemplates,
            name: 'streamingSingleApiCampaignTemplates',
        },
    ];
    const _getactivityActiveListDropDown = async () => {
        const { datas } = await getactivityActiveList();
    };
    _getactivityActiveListDropDown();
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-tabs type="line" animated>
                <n-tab-pane v-for="(tab, index) in tabs" :key="index" :name="tab.name" :tab="tab.label">
                    <component :is="tab.component"></component>
                </n-tab-pane>
            </n-tabs>
        </n-space>
    </CommonPage>
</template>

<style lang="scss" scoped></style>
