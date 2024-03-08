<script lang="ts" setup>
    import { postactivityActiveListDropDown } from '@/api';
    import singleApiContestEventTemplate from '../singleApiContestEventTemplate/index.vue';
    import firstDepositDesignatedVenueEventTemplate from '../firstDepositDesignatedVenueEventTemplate/index.vue';
    import streamingSingleApiCampaignTemplates from '../streamingSingleApiCampaignTemplates/index.vue';
    import luckyWheel from '../luckyWheel/index.vue';
    import recharge from '../recharge/index.vue';
    import registration from '../registration/index.vue';

    const { t } = useI18n();
    const defaultActivity = ref(1);

    const activityList = [
        { value: 1, label: t('幸运转盘The Lucky Wheel'), component: luckyWheel },
        { value: 2, label: t('充值送top-up bonus'), component: recharge },
        { value: 3, label: t('注册送registration bonus '), component: registration },
        { value: 4, label: t('首存活动first deposit activity '), component: firstDepositDesignatedVenueEventTemplate },
        { value: 5, label: t('单一api竞赛活动Single api contest activity '), component: singleApiContestEventTemplate },
        { value: 6, label: t('单一api流水活动Single api statement activity '), component: streamingSingleApiCampaignTemplates },
    ];

    const _postactivityActiveListDropDown = async () => {
        const { datas } = await postactivityActiveListDropDown({ params: {} });
        console.log('datas1111', datas);
    };
    _postactivityActiveListDropDown;
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space vertical class="mb-10">
            <n-space inline>
                <n-select class="w-180" type="text" v-model:value="defaultActivity" :placeholder="$t('请输入')" :options="activityList" />
            </n-space>
        </n-space>
        <component :is="activityList[defaultActivity - 1].component"></component>
    </CommonPage>
</template>

<style lang="scss" scoped></style>
