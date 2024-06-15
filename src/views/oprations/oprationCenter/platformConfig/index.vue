<script setup lang="ts">
    import { getapplicationSetting } from '@/api';
    import {
        allSwitch,
        bankCardSwitch,
        codeConfig,
        frontendLoginConfig,
        frontendRegistrationConfig,
        googleSwitch,
        memberBankCard,
        platformConfig,
        promotionConfig,
        rechargeSwitch,
        registrationSwitch,
        risk,
        siteSwitch,
        subordinates,
        venueConfig,
        ipWhitelistSwitch,
    } from './components';

    // import { useLoading } from '@/hooks';
    const { t } = useI18n();

    const target = ref(null);
    const targetIsVisible = useElementVisibility(target);
    const curItemdetail = ref({});
    const showanchor = ref(false);

    // const { setLoading, loading } = useLoading();

    const tabs = [
        { name: 'platform', label: t('平台配置'), content: platformConfig, id: 'platformConfig' },
        { name: 'memberCard', label: t('会员银行卡配置'), content: memberBankCard, id: 'memberBankCard' },
        { name: 'codeConfig', label: t('平台打码配置'), content: codeConfig, id: 'codeConfig' },
        { name: 'promotionConfig', label: t('玩家推广返佣配置'), content: promotionConfig, id: 'promotionConfig' },
        { name: 'ipWhitelistSwitch', label: t('IP白名单开关'), content: ipWhitelistSwitch, id: 'ipWhitelistSwitch' },
        { name: 'registrationSwitch', label: t('平台注册开关'), content: registrationSwitch, id: 'registrationSwitch' },
        { name: 'risk', label: t('平台风险配置'), content: risk, id: 'risk' },
        { name: 'subordinates', label: t('人人代直属下级最大个数'), content: subordinates, id: 'subordinates' },
        { name: 'allSwitch', label: t('人人代开关'), content: allSwitch, id: 'allSwitch' },
        { name: 'bankCardSwitch', label: t('银行卡账户校验开关'), content: bankCardSwitch, id: 'bankCardSwitch' },
        { name: 'siteSwitch', label: t('站点维护'), content: siteSwitch, id: 'siteSwitch' },
        { name: 'rechargeSwitch', label: t('上传充值凭证开关'), content: rechargeSwitch, id: 'rechargeSwitch' },
        { name: 'googleSwitch', label: t('后台登录谷歌验证码开关'), content: googleSwitch, id: 'googleSwitch' },
        { name: 'frontendRegistrationConfig', label: t('前端注册项配置'), content: frontendRegistrationConfig, id: 'frontendRegistrationConfig' },
        { name: 'frontendLoginConfig', label: t('前端登录配置'), content: frontendLoginConfig, id: 'frontendLoginConfig' },
        { name: 'venuConfig', label: t('场馆返利比例配置'), content: venueConfig, id: 'venuConfig' },
    ];

    const scrollToDiv = id => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const _getapplicationSetting = async () => {
        // setLoading(true);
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
    <CommonPage class="cus-scroll-y wh-full p-15 flex">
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

<style lang="scss" scoped></style>
