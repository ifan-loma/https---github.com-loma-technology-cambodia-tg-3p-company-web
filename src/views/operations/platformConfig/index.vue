<script setup lang="ts">
    import { getapplicationSetting } from '@/api';
    import {
        allSwitch,
        bankCardSwitch,
        cmsConfig,
        codeConfig,
        flowReturnConfig,
        frontendLoginConfig,
        frontendRegistrationConfig,
        googleSwitch,
        ipWhitelistSwitch,
        memberBankCard,
        platformConfig,
        profitAndLossReturnConfig,
        rechargeRebateConfig,
        rechargeSwitch,
        registrationSwitch,
        risk,
        siteSwitch,
        subordinates,
        venueConfig,
    } from './components';

    const { t } = useI18n();

    const target = ref(null);
    const targetIsVisible = useElementVisibility(target);
    const curItemdetail = ref({});
    const showanchor = ref(false);

    const tabs = [
        { name: 'platform', label: t('platform_configuration'), content: platformConfig, id: 'platformConfig' },
        { name: 'cms', label: t('CMS_approval_configuration'), content: cmsConfig, id: 'cmsConfig' },
        { name: 'memberCard', label: t('member_bank'), content: memberBankCard, id: 'memberBankCard' },
        { name: 'codeConfig', label: t('platform_betting'), content: codeConfig, id: 'codeConfig' },
        { name: 'ipWhitelistSwitch', label: t('ip_whitelist_switch'), content: ipWhitelistSwitch, id: 'ipWhitelistSwitch' },
        { name: 'registrationSwitch', label: t('platform_registration'), content: registrationSwitch, id: 'registrationSwitch' },
        { name: 'risk', label: t('platform_risk'), content: risk, id: 'risk' },
        { name: 'subordinates', label: t('maximum_number'), content: subordinates, id: 'subordinates' },
        { name: 'allSwitch', label: t('agent_switch'), content: allSwitch, id: 'allSwitch' },
        { name: 'flowReturnConfig', label: t('Everyone_s_loan_flow_returning_configuration'), content: flowReturnConfig, id: 'flowReturnConfig' },
        {
            name: 'rechargeRebateConfig',
            label: t('Renren_loan_recharge_rebate_configuration'),
            content: rechargeRebateConfig,
            id: 'rechargeRebateConfig',
        },
        {
            name: 'profitAndLossReturnConfig',
            label: t('Renren_s_loan_profit_and_loss_returning_commission_configuration'),
            content: profitAndLossReturnConfig,
            id: 'profitAndLossReturnConfig',
        },
        { name: 'bankCardSwitch', label: t('bank_card_account'), content: bankCardSwitch, id: 'bankCardSwitch' },
        { name: 'siteSwitch', label: t('site_maintenance'), content: siteSwitch, id: 'siteSwitch' },
        { name: 'rechargeSwitch', label: t('upload_recharge'), content: rechargeSwitch, id: 'rechargeSwitch' },
        { name: 'googleSwitch', label: t('backend_login'), content: googleSwitch, id: 'googleSwitch' },
        {
            name: 'frontendRegistrationConfig',
            label: t('frontend_registration'),
            content: frontendRegistrationConfig,
            id: 'frontendRegistrationConfig',
        },
        { name: 'frontendLoginConfig', label: t('frontend_login'), content: frontendLoginConfig, id: 'frontendLoginConfig' },
        { name: 'venuConfig', label: t('venue_rebate'), content: venueConfig, id: 'venuConfig' },
    ];

    const scrollToDiv = id => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const _getapplicationSetting = async () => {
        try {
            const { datas } = await getapplicationSetting();
            curItemdetail.value = datas;
            showanchor.value = true;
        } finally {
            // setLoading(false);
        }
    };

    _getapplicationSetting();
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-10 flex">
        <div class="flex">
            <div class="flex-1">
                <n-space inline ref="target">
                    <template v-for="tab in tabs" :key="tab.id">
                        <n-button strong secondary type="primary" @click="scrollToDiv(tab.id)">{{ tab.label }}</n-button>
                    </template>
                </n-space>
                <n-space vertical class="mt-30">
                    <div v-for="(tab, index) in tabs" :key="index" :name="tab.name" :tab="tab.label">
                        <component
                            :id="tab.id"
                            :is="tab.content"
                            :label="tab.label"
                            :curItemdetail="curItemdetail"
                            @getData="_getapplicationSetting"></component>
                        <n-divider dashed class="mt-50" v-if="index < tabs.length - 1" />
                    </div>
                </n-space>
            </div>
            <div class="w-200px">
                <div v-show="showanchor">
                    <transition name="scale" mode="out-in">
                        <n-anchor
                            v-show="!targetIsVisible"
                            affix
                            listen-to=".cus-scroll-y"
                            :trigger-top="24"
                            :top="120"
                            style="z-index: 1"
                            :bound="24">
                            <n-anchor-link
                                class="max-w-200 text-ellipsis"
                                v-for="tab in tabs"
                                :key="tab.id"
                                :title="tab.label"
                                @click="scrollToDiv(tab.id)" />
                        </n-anchor>
                    </transition>
                </div>
            </div>
        </div>
    </CommonPage>
</template>
