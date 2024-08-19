<script lang="ts" setup>
    import { useCustomModal } from '~/src/hooks';
    import {
        bank,
        baseInfo,
        changeFundsAccount,
        codeAccountChanges,
        codeWashingConfig,
        cryptoCurrency,
        dailyTurnover,
        loginLog,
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
        { name: 'baseInfo', label: t('用户详情'), content: baseInfo },
        { name: 'bank', label: t('银行卡'), content: bank },
        { name: 'cryptoCurrency', label: t('虚拟币地址'), content: cryptoCurrency },
        { name: 'codeWashingConfig', label: t('会员洗码'), content: codeWashingConfig },
        { name: 'thirdPartyFundDetails', label: t('三方资金明细'), content: thirdPartyFundDetails },
        { name: 'changeFundsAccount', label: t('资金帐变'), content: changeFundsAccount },
        { name: 'codeAccountChanges', label: t('打码帐变'), content: codeAccountChanges },
        { name: 'dailyTurnover', label: t('每日流水'), content: dailyTurnover },
        { name: 'loginLog', label: t('登录日志'), content: loginLog },
        { name: 'vipLevelRecord', label: t('vip等级记录'), content: vipLevelRecord },
    ];

    const title = ref('用户详情');
    const updateTabs = (val: string) => {
        title.value = tabs.filter(i => val === i.name)[0].label;
    };
</script>

<template>
    <n-drawer v-model:show="showModal" width="80%" placement="right" :z-index="10000" resizable>
        <n-drawer-content :title="title" closable>
            <n-tabs type="line" animated placement="right" @update:value="updateTabs" class="h-full">
                <n-tab-pane v-for="(tab, index) in tabs" :key="index" :name="tab.name" :tab="tab.label" class="h-100% !w-[calc(100%-117px)]">
                    <component :is="tab.content" :curItemdetail="curItemdetail"></component>
                </n-tab-pane>
            </n-tabs>
        </n-drawer-content>
    </n-drawer>
</template>
