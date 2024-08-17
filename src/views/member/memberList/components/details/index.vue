<!--
 * @Author: your name
 * @Date: 2024-03-04 14:04:07
 * @LastEditors: your name
 * @LastEditTime: 2024-08-07 18:03:55
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\member\memberList\components\details\index.vue
-->
<script lang="ts" setup>
    import { useCustomModal } from '~/src/hooks';
    import {
        bank,
        baseInfo,
        changeFundsAccount,
        codeWashingConfig,
        cryptoCurrency,
        fundingInfo,
        memberCodeAccountChanges,
        memberDailyTurnover,
        memberLoginLog,
        memberRechargeFlow,
        promotionData,
        thirdPartyFundDetails,
        vipLevelRecord,
    } from './components';

    interface Props {
        show: boolean;
        curItemdetail: any;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
    }

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();
    const { showModal } = useCustomModal(props, emit);

    const { t } = useI18n();

    const tabs = [
        { name: 'baseInfo', label: t('基本信息'), content: baseInfo },
        { name: 'fundingInfo', label: t('资金信息'), content: fundingInfo },
        { name: 'promotionData', label: t('推广数据'), content: promotionData },
        { name: 'bank', label: t('会员银行卡列表'), content: bank },
        { name: 'cryptoCurrency', label: t('虚拟币地址列表'), content: cryptoCurrency },
        { name: 'codeWashingConfig', label: t('会员洗码配置'), content: codeWashingConfig },
        { name: 'thirdPartyFundDetails', label: t('第三方资金明细'), content: thirdPartyFundDetails },
        { name: 'changeFundsAccount', label: t('会员资金帐变'), content: changeFundsAccount },
        { name: 'memberRechargeFlow', label: t('会员充值流水'), content: memberRechargeFlow },
        { name: 'memberCodeAccountChanges', label: t('会员打码帐变'), content: memberCodeAccountChanges },
        { name: 'memberDailyTurnover', label: t('会员每日流水'), content: memberDailyTurnover },
        { name: 'memberLoginLog', label: t('会员登录日志'), content: memberLoginLog },
        { name: 'vipLevelRecord', label: t('vip等级记录'), content: vipLevelRecord },
    ];

    const title = ref('基本信息');
    const updateTabs = (val: string) => {
        title.value = tabs.filter(i => val === i.name)[0].label;
    };
</script>

<template>
    <n-drawer v-model:show="showModal" width="80%" placement="right">
        <n-drawer-content :title="title" closable>
            <n-tabs type="line" animated placement="right" class="h-100%" @update:value="updateTabs">
                <n-tab-pane v-for="(tab, index) in tabs" :key="index" :name="tab.name" :tab="tab.label" class="h-100%">
                    <div class="cus-scroll-y wh-full flex-col">
                        <component :is="tab.content" :curItemdetail="curItemdetail"></component>
                    </div>
                </n-tab-pane>
            </n-tabs>
        </n-drawer-content>
    </n-drawer>
</template>

<style scoped lang="scss">
    :deep(.n-tabs-pane-wrapper) {
        height: 100%;
    }
</style>
