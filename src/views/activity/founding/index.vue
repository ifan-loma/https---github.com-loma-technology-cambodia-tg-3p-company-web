<script lang="ts" setup>
    import {
        firstDepositActivityTemplate,
        inviteFriendsTemplate,
        luckyWheelActivityTemplate,
        redEnvelopeRainTemplate,
        registrationActivityTemplate,
        runningWaterActivityTemplate,
        topupActivityTemplate,
        turnoverActivityTemplate,
    } from './components';

    import { useAcitvityList, useCustomModal, useLangLabel } from '@/hooks';

    const { acitvitiesList } = useAcitvityList();
    const { languageList } = useLangLabel();

    interface Emits {
        (e: 'update:show', val: boolean): void;
    }

    const props = defineProps<{
        show: boolean;
        activeId: string;
        activeType: string;
    }>();

    const emit = defineEmits<Emits>();

    const { showModal } = useCustomModal(props, emit);

    const COMPONENTS = ref({
        1: shallowRef(firstDepositActivityTemplate),
        2: shallowRef(runningWaterActivityTemplate),
        3: shallowRef(turnoverActivityTemplate),
        4: shallowRef(luckyWheelActivityTemplate),
        5: shallowRef(topupActivityTemplate),
        6: shallowRef(registrationActivityTemplate),
        7: shallowRef(redEnvelopeRainTemplate),
        8: shallowRef(inviteFriendsTemplate),
    });

    const computedTabs = computed(() => {
        if (props.activeType) {
            return acitvitiesList.value.filter(tab => tab.activityId === Number(props.activeType));
        } else {
            return acitvitiesList.value;
        }
    });
</script>
<template>
    <n-drawer v-model:show="showModal" :width="1200" placement="right">
        <n-drawer-content closable :title="$t('merchant_details')">
            <n-space inline class="mb-10" v-if="acitvitiesList.length">
                <n-tabs type="line" animated>
                    <n-tab-pane v-for="(tab, index) in computedTabs" :key="index" :name="tab.activityName" :tab="tab.activityName">
                        <component
                            :is="COMPONENTS[tab.activityId]"
                            :languageList="languageList"
                            :activeId="activeId"
                            :activeType="activeType"></component>
                    </n-tab-pane>
                </n-tabs>
            </n-space>
        </n-drawer-content>
    </n-drawer>
</template>
