<!--
 * @Author: your name
 * @Date: 2024-03-04 14:04:07
 * @LastEditors: your name
 * @LastEditTime: 2024-03-29 18:32:38
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\memberManagement\memberListDetails\index.vue
-->
<script lang="ts" setup>
    import {
        baseInfo,
        codeWashingConfig,
        coinAddressList,
        fundingInfo,
        memberBankList,
        memberCodeAccountChanges,
        memberDailyTurnover,
        memberFundsAccountChanges,
        memberLoginLog,
        memberRechargeFlow,
        promotionData,
        thirdPartyFundDetails,
        vipLevelRecord,
    } from './components';

    const { t } = useI18n();

    const tabs = [
        { name: 'baseInfo', label: t('基本信息'), content: baseInfo },
        { name: 'fundingInfo', label: t('资金信息'), content: fundingInfo },
        { name: 'promotionData', label: t('推广数据'), content: promotionData },
        { name: 'memberBankLoist', label: t('会员银行卡列表'), content: memberBankList },
        { name: 'coinAddressList', label: t('虚拟币地址列表'), content: coinAddressList },
        { name: 'codeWashingConfig', label: t('会员洗码配置'), content: codeWashingConfig },
        { name: 'thirdPartyFundDetails', label: t('第三方资金明细'), content: thirdPartyFundDetails },
        { name: 'memberFundsAccountChanges', label: t('会员资金帐变'), content: memberFundsAccountChanges },
        { name: 'memberRechargeFlow', label: t('会员充值流水'), content: memberRechargeFlow },
        { name: 'memberCodeAccountChanges', label: t('会员打码帐变'), content: memberCodeAccountChanges },
        { name: 'memberDailyTurnover', label: t('会员每日流水'), content: memberDailyTurnover },
        { name: 'memberLoginLog', label: t('会员登录日志'), content: memberLoginLog },
        { name: 'vipLevelRecord', label: t('vip等级记录'), content: vipLevelRecord },
    ];
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-tabs type="line" animated placement="right">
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
