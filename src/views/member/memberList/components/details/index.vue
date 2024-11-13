<script lang="ts" setup>
    import { useCustomModal } from '@/hooks';
    import {
        bank,
        baseInfo,
        changeFundsAccount,
        cryptoCurrency,
        loginLog,
        memberAbnormalOrders,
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

    const { t, locale } = useI18n();

    const tabs = [
        { name: 'baseInfo', label: t('user_details'), content: baseInfo },
        { name: 'bank', label: t('bank_card'), content: bank },
        { name: 'cryptoCurrency', label: t('virtual_currency_address'), content: cryptoCurrency },
        { name: 'thirdPartyFundDetails', label: t('third_party_fund'), content: thirdPartyFundDetails },
        { name: 'changeFundsAccount', label: t('fund_account'), content: changeFundsAccount },
        { name: 'loginLog', label: t('login_log'), content: loginLog },
        { name: 'vipLevelRecord', label: t('vip_level_record'), content: vipLevelRecord },
        { name: 'memberAbnormalOrders', label: t('Member_abnormal_order'), content: memberAbnormalOrders },
    ];

    const title = ref(t('user_details'));
    const updateTabs = (val: string) => {
        title.value = tabs.filter(i => val === i.name)[0].label;
    };
</script>

<template>
    <n-drawer v-model:show="showModal" width="80%" placement="right" :z-index="100" resizable :mask-closable="false">
        <n-drawer-content :title="title + '---' + curItemdetail.memberAccount" closable>
            <n-tabs type="line" animated placement="right" @update:value="updateTabs" class="h-full">
                <n-tab-pane
                    v-for="(tab, index) in tabs"
                    :key="index"
                    :name="tab.name"
                    :tab="tab.label"
                    class="h-100% !w-[calc(100%-117px)]"
                    :class="{ '!w-[calc(100%-170px)]': locale !== 'zh-CN' }">
                    <component :is="tab.content" :curItemdetail="curItemdetail"></component>
                </n-tab-pane>
            </n-tabs>
        </n-drawer-content>
    </n-drawer>
</template>
