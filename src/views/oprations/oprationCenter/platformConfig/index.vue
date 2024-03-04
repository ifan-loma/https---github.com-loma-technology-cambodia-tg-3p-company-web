<script setup lang="ts">
    import { basicInfoVue, financialInfo, bankCardInfo, loginInfo } from './components';
    const { t } = useI18n();

    const tabs = [
        { name: 'platform', label: t('平台配置'), content: basicInfoVue, id: 'basicInfoVue1' },
        { name: 'Member Bank Card Configuration', label: t('会员银行卡配置'), content: basicInfoVue, id: 'basicInfoVue2' },
        { name: 'login', label: t('登录信息'), content: basicInfoVue, id: 'basicInfoVue3' },
        { name: 'bank', label: t('银行卡信息'), content: basicInfoVue, id: 'basicInfoVue' },
        { name: 'bank', label: t('银行卡信息'), content: basicInfoVue, id: 'basicInfoVue' },
        { name: 'bank', label: t('银行卡信息'), content: basicInfoVue, id: 'basicInfoVue' },
        { name: 'bank', label: t('银行卡信息'), content: basicInfoVue, id: 'basicInfoVue' },
        { name: 'bank', label: t('银行卡信息'), content: basicInfoVue, id: 'basicInfoVue' },
        { name: 'bank', label: t('银行卡信息'), content: basicInfoVue, id: 'basicInfoVue' },
        { name: 'bank', label: t('银行卡信息'), content: basicInfoVue, id: 'basicInfoVue' },
        { name: 'bank', label: t('银行卡信息'), content: basicInfoVue, id: 'basicInfoVue' },
        { name: 'bank', label: t('银行卡信息'), content: basicInfoVue, id: 'basicInfoVue' },
        { name: 'bank', label: t('银行卡信息'), content: basicInfoVue, id: 'basicInfoVue' },
        { name: 'bank', label: t('银行卡信息'), content: basicInfoVue, id: 'basicInfoVue' },
        { name: 'bank', label: t('银行卡信息'), content: basicInfoVue, id: 'basicInfoVue' },
        { name: 'bank', label: t('银行卡信息'), content: basicInfoVue, id: 'basicInfoVue' },
        { name: 'bank', label: t('银行卡信息'), content: basicInfoVue, id: 'basicInfoVue' },
        { name: 'bank', label: t('银行卡信息'), content: basicInfoVue, id: 'basicInfoVue' },
        { name: 'bank', label: t('银行卡信息'), content: basicInfoVue, id: 'basicInfoVue' },
        { name: 'bank', label: t('银行卡信息'), content: basicInfoVue, id: 'basicInfoVue' },
        { name: 'bank', label: t('银行卡信息'), content: basicInfoVue, id: 'basicInfoVue' },
    ];
    const scrollToDiv = id => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <div>
            <n-space inline>
                <template v-for="(tab, index) in tabs" :key="index">
                    <n-button strong secondary type="primary" @click="scrollToDiv(tab.id)">{{ tab.label }}</n-button>
                </template>
            </n-space>
        </div>

        <n-space vertical class="mt-30">
            <div v-for="(tab, index) in tabs" :key="index" :name="tab.name" :tab="tab.label">
                <component :id="tab.id" :is="tab.content"></component>
            </div>
            <basicInfoVue id="basicInfoVue"></basicInfoVue>
        </n-space>
    </CommonPage>
</template>
