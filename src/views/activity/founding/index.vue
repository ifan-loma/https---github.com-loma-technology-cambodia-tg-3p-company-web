<script lang="ts" setup>
    import { getVipManageconfig } from '@/api';
    import { useUserStore } from '@/store';
    import {
        firstDepositActivityTemplate,
        inviteFriendsTemplate,
        luckyWheelActivityTemplate,
        redEnvelopeRainTemplate,
        registrationActivityTemplate,
        runningWaterActivityTemplate,
        topupActivityTemplate,
        turnoverActivityTemplate,
        luckyWheelNoLogin,
    } from './components';

    import { useAcitvityList, useCustomModal, useLangLabel } from '@/hooks';

    defineOptions({
        name: 'founding',
    });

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
        9: shallowRef(luckyWheelNoLogin),
    });

    const computedTabs = computed(() => {
        if (props.activeType) {
            return acitvitiesList.value.filter(tab => tab.activityId === Number(props.activeType));
        } else {
            return acitvitiesList.value;
        }
    });

    const loading = ref(false);
    const saveAll = async () => {
        await (tabsRef.value && tabsRef.value[0].saveAll());
    };

    const updateLoading = (show: boolean) => {
        loading.value = show;
    };

    const getData = () => {
        emit('getData');
        showModal.value = false;
    };

    //获取vip等级列表
    const levelList = ref<any[]>([]);
    const getVipLevelList = async () => {
        try {
            const { datas } = await getVipManageconfig();
            levelList.value = datas.configurations;
        } catch (error) {
            console.error(error);
        }
    };

    onMounted(() => {
        getVipLevelList();
        useUserStore().setMerchantInfo();
    });
</script>
<template>
    <n-drawer v-model:show="showModal" :width="1200" placement="right" :mask-closable="false">
        <n-drawer-content closable :title="activeId ? $t('Editing_activity') : $t('New_activity')">
            <div class="mb-10" v-if="acitvitiesList.length">
                <n-tabs type="line" animated>
                    <n-tab-pane v-for="(tab, index) in computedTabs" :key="index" :name="tab.activityName" :tab="tab.activityName">
                        <component
                            ref="tabsRef"
                            :is="COMPONENTS[tab.activityId]"
                            :languageList="languageList"
                            :levelList="levelList"
                            :activeId="activeId"
                            :activeType="activeType"
                            :loading="loading"
                            @updateLoading="updateLoading"
                            @getData="getData"></component>
                    </n-tab-pane>
                </n-tabs>
            </div>
            <template #footer>
                <div class="flex justify-center w-100%">
                    <n-button class="mr-2" type="info" @click="saveAll" :loading="loading">
                        <template #icon>
                            <TheIcon icon="ant-design:save-outlined" />
                        </template>
                        {{ $t('save_all') }}
                    </n-button>
                </div>
            </template>
        </n-drawer-content>
    </n-drawer>
</template>
