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
        (e: 'getData'): void;
    }

    const props = defineProps<{
        show: boolean;
        activeId: string;
        activeType: string;
    }>();

    const emit = defineEmits<Emits>();
    const tabsRef = ref<any>(null);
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

    const loading = ref(false);
    const saveAll = () => {
        tabsRef.value && tabsRef.value[0].saveAll();
    };

    const updateLoading = (show: boolean) => {
        loading.value = show;
    };

    const getData = () => {
        emit('getData');
        showModal.value = false;
    };
</script>
<template>
    <n-drawer v-model:show="showModal" :width="1200" placement="right">
        <n-drawer-content closable :title="activeId ? $t('编辑活动') : $t('新增活动')">
            <n-space inline class="mb-10" v-if="acitvitiesList.length">
                <n-tabs type="line" animated>
                    <n-tab-pane v-for="(tab, index) in computedTabs" :key="index" :name="tab.activityName" :tab="tab.activityName">
                        <component
                            ref="tabsRef"
                            :is="COMPONENTS[tab.activityId]"
                            :languageList="languageList"
                            :activeId="activeId"
                            :activeType="activeType"
                            :loading="loading"
                            @updateLoading="updateLoading"
                            @getData="getData"></component>
                    </n-tab-pane>
                </n-tabs>
            </n-space>
            <template #footer>
                <div class="flex justify-center w-100%">
                    <n-button class="mr-2" type="success" @click="saveAll" :loading="loading">
                        <template #icon>
                            <TheIcon icon="ant-design:check-circle-outlined" />
                        </template>
                        {{ $t('save_all') }}
                    </n-button>
                </div>
            </template>
        </n-drawer-content>
    </n-drawer>
</template>
