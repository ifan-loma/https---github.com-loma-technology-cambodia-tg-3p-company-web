<script lang="ts" setup>
    import { basicInfoVue, financialInfo, bankCardInfo, loginInfo } from './components';

    const { t } = useI18n();

    const tabs = [
        { name: 'basic', label: t('基本信息'), content: basicInfoVue },
        { name: 'financial', label: t('财务信息'), content: financialInfo },
        { name: 'login', label: t('登录信息'), content: loginInfo },
        { name: 'bank', label: t('银行卡信息'), content: bankCardInfo },
    ];
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-tabs type="line" animated>
            <n-tab-pane v-for="(tab, index) in tabs" :key="index" :name="tab.name" :tab="tab.label">
                <component :is="tab.content"></component>
            </n-tab-pane>
        </n-tabs>
    </CommonPage>
</template>
<style scoped>
    /* :deep(.n-tabs .n-tabs-tab-pad) {
        width: 100px;
    } */
</style>
