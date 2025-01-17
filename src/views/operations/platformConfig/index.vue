<script setup lang="ts">
    import { getapplicationSetting } from '@/api';
    import {
        allSwitch,
        cmsConfig,
        codeConfig,
        flowReturnConfig,
        frontendLoginConfig,
        frontendRegistrationConfig,
        googleSwitch,
        ipWhitelistSwitch,
        memberBankCard,
        platformConfig,
        rechargeSwitch,
        registrationSwitch,
        risk,
        siteSwitch,
        smsConfig,
        subordinates,
        telegramRechargeConfig,
        venueConfig,
        withdrawConfig,
    } from './components';

    defineOptions({
        name: 'platformConfig',
    });

    const { t } = useI18n();

    const target = ref(null);
    const targetIsVisible = useElementVisibility(target);
    const curItemdetail = ref({});
    const showanchor = ref(false);

    const tabs = [
        { name: 'platform', label: t('platform_configuration'), content: platformConfig, id: 'platformConfig' },
        { name: 'cms', label: t('CMS_approval_configuration'), content: cmsConfig, id: 'cmsConfig' },
        { name: 'sms', label: t('sms_config'), content: smsConfig, id: 'smsConfig' },
        { name: 'telegramRechargeConfig', label: t('telegram_recharge_config'), content: telegramRechargeConfig, id: 'telegramRechargeConfig' },
        { name: 'memberCard', label: t('member_bank'), content: memberBankCard, id: 'memberBankCard' },
        { name: 'codeConfig', label: t('platform_betting'), content: codeConfig, id: 'codeConfig' },
        { name: 'codeConfig', label: t('Withdrawal_Configuration'), content: withdrawConfig, id: 'withdrawConfig' },
        { name: 'ipWhitelistSwitch', label: t('ip_whitelist_switch'), content: ipWhitelistSwitch, id: 'ipWhitelistSwitch' },
        { name: 'registrationSwitch', label: t('platform_registration'), content: registrationSwitch, id: 'registrationSwitch' },
        { name: 'risk', label: t('platform_risk'), content: risk, id: 'risk' },
        { name: 'subordinates', label: t('maximum_number'), content: subordinates, id: 'subordinates' },
        { name: 'allSwitch', label: t('agent_switch'), content: allSwitch, id: 'allSwitch' },
        { name: 'flowReturnConfig', label: t('Renrendai_config'), content: flowReturnConfig, id: 'flowReturnConfig' },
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
            <div class="flex-1 mr-15">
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
