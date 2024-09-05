<script lang="tsx" setup>
    import { getVipManageconfig, updateVipManagementConfig, vipManagementConfigPut } from '@/api';
    import usePermission from '@/hooks/usePermission';
    import { FormInst, NButton, NInputNumber, NSpace, NSwitch } from 'naive-ui';

    const { t } = useI18n();
    const formRef = ref<FormInst | null>(null);
    const loading = ref(false); //表格LOADING
    const btnLoading = ref(false); //保存配置LOADING
    const switchLoading = ref(false); //控制语言总开关保存配置LOADING

    const { hasPermission } = usePermission();

    const rules = {
        dailyRewardMultiplier: [{ type: 'number', required: true, trigger: ['blur', 'change'], message: t('please_enter_daily') }],
        degradeDuePeriod: [{ type: 'number', required: true, trigger: ['blur', 'change'], message: t('please_enter_retention') }],
        upgradeRewardMultiplier: [{ type: 'number', required: true, trigger: ['blur', 'change'], message: t('please_enter_upgrade') }],
    };

    const searchFrom = ref({
        dailyRewardMultiplier: 0,
        degradeDuePeriod: 0,
        upgradeRewardMultiplier: 0,
        displayToggle: 0,
        rules: [] as any[],
    });

    const createColumns = ({
        handleUpdateValue,
    }: {
        handleUpdateValue: (rowData: Request_API.configurations, key: string, index: number) => void;
    }) => {
        return [
            {
                key: 'vipLevelName',
                title: t('vip_level'),
                align: 'center',
                width: 80,
                fixed: 'left',
            },
            {
                key: 'turnoverPromotion',
                title: t('promotion_valid'),
                align: 'center',
                width: 120,
                render(row: any) {
                    return <NInputNumber show-button={false} min={0} v-model:value={row.turnoverPromotion} />;
                },
            },
            {
                key: 'turnoverPromotionVisibility',
                title: t('display_switch'),
                align: 'center',
                width: 100,
                render(rowData: any) {
                    return (
                        <NSpace justify="center">
                            <NSwitch
                                checked-value={1}
                                unchecked-value={0}
                                value={rowData.turnoverPromotionVisibility}
                                loading={rowData.loading1}
                                onUpdateValue={() => handleUpdateValue(rowData, 'turnoverPromotionVisibility', 1)}>
                                {{ checked: () => t('open'), unchecked: () => t('close') }}
                            </NSwitch>
                        </NSpace>
                    );
                },
            },
            {
                key: 'depositsPromotion',
                title: t('promotion_cumulative'),
                align: 'center',
                width: 120,
                render(row: any) {
                    return <NInputNumber show-button={false} min={0} v-model:value={row.depositsPromotion} />;
                },
            },
            {
                key: 'depositsPromotionVisibility',
                title: t('display_switch'),
                align: 'center',
                width: 100,
                render(rowData: any) {
                    return (
                        <NSpace justify="center">
                            <NSwitch
                                checked-value={1}
                                unchecked-value={0}
                                value={rowData.depositsPromotionVisibility}
                                loading={rowData.loading2}
                                onUpdateValue={() => handleUpdateValue(rowData, 'depositsPromotionVisibility', 2)}>
                                {{ checked: () => t('open'), unchecked: () => t('close') }}
                            </NSwitch>
                        </NSpace>
                    );
                },
            },
            {
                key: 'flowRelegation',
                title: t('retention_valid'),
                align: 'center',
                width: 120,
                render(row: any) {
                    return <NInputNumber show-button={false} min={0} v-model:value={row.flowRelegation} />;
                },
            },
            {
                key: 'flowRelegationVisibility',
                title: t('display_switch'),
                align: 'center',
                width: 100,
                render(rowData: any) {
                    return (
                        <NSpace justify="center">
                            <NSwitch
                                checked-value={1}
                                unchecked-value={0}
                                value={rowData.flowRelegationVisibility}
                                loading={rowData.loading3}
                                onUpdateValue={() => handleUpdateValue(rowData, 'flowRelegationVisibility', 3)}>
                                {{ checked: () => t('open'), unchecked: () => t('close') }}
                            </NSwitch>
                        </NSpace>
                    );
                },
            },

            {
                key: 'dailyRewards',
                title: t('daily_reward'),
                align: 'center',
                width: 120,
                render(row: any) {
                    return <NInputNumber show-button={false} min={0} v-model:value={row.dailyRewards} />;
                },
            },
            {
                key: 'dailyRewardsVisibility',
                title: t('display_switch'),
                align: 'center',
                width: 100,
                render(rowData: any) {
                    return (
                        <NSpace justify="center">
                            <NSwitch
                                checked-value={1}
                                unchecked-value={0}
                                value={rowData.dailyRewardsVisibility}
                                loading={rowData.loading4}
                                onUpdateValue={() => handleUpdateValue(rowData, 'dailyRewardsVisibility', 4)}>
                                {{ checked: () => t('open'), unchecked: () => t('close') }}
                            </NSwitch>
                        </NSpace>
                    );
                },
            },
            {
                key: 'promotionRewards',
                title: t('promotion_reward'),
                align: 'center',
                width: 120,
                render(row: any) {
                    return <NInputNumber show-button={false} min={0} v-model:value={row.promotionRewards} />;
                },
            },
            {
                key: 'promotionRewardsVisibility',
                title: t('display_switch'),
                align: 'center',
                width: 100,
                render(rowData: any) {
                    return (
                        <NSpace justify="center">
                            <NSwitch
                                checked-value={1}
                                unchecked-value={0}
                                value={rowData.promotionRewardsVisibility}
                                loading={rowData.loading5}
                                onUpdateValue={() => handleUpdateValue(rowData, 'promotionRewardsVisibility', 5)}>
                                {{ checked: () => t('open'), unchecked: () => t('close') }}
                            </NSwitch>
                        </NSpace>
                    );
                },
            },
        ];
    };

    const columns = createColumns({
        handleUpdateValue: async (rowData: Request_API.configurations, key: string, index: number) => {
            if (!hasPermission('displaySwitch')) {
                window.$notification?.warning({ title: t('you_do_not'), duration: 1500 });
                return;
            }
            rowData[`loading${index}`] = true;
            try {
                rowData[key] = rowData[key] === 1 ? 0 : 1;
                await vipManagementConfigPut({ params: rowData });
                window.$notification?.success({ title: t('operation_successful'), duration: 1500 });
            } finally {
                rowData[`loading${index}`] = false;
            }
        },
    });

    const tableData = ref<Request_API.configurations[]>([]);

    const getData = async () => {
        loading.value = true;
        try {
            const res = await getVipManageconfig();
            searchFrom.value.degradeDuePeriod = res.datas.degradeDuePeriod;
            searchFrom.value.dailyRewardMultiplier = res.datas.dailyRewardMultiplier;
            searchFrom.value.upgradeRewardMultiplier = res.datas.upgradeRewardMultiplier;
            tableData.value = res.datas.configurations;
            searchFrom.value.rules = res.datas.rules;
            searchFrom.value.displayToggle = res.datas.displayToggle;

            console.log(searchFrom.value);
        } catch (error) {
            console.error(error);
        } finally {
            loading.value = false;
        }
    };

    const saveConfig = () => {
        formRef.value?.validate(errors => {
            if (!errors) {
                updateData();
            } else {
                console.log(errors);
            }
        });
    };

    const updateData = async () => {
        btnLoading.value = true;
        try {
            await updateVipManagementConfig({
                params: {
                    configurations: tableData.value,
                    degradeDuePeriod: searchFrom.value.degradeDuePeriod,
                    dailyRewardMultiplier: searchFrom.value.dailyRewardMultiplier,
                    upgradeRewardMultiplier: searchFrom.value.upgradeRewardMultiplier,
                    rules: searchFrom.value.rules,
                    displayToggle: searchFrom.value.displayToggle,
                },
            });
            window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
            getData();
        } finally {
            btnLoading.value = false;
        }
    };

    const readonly = ref(false);

    const getEditorData = (val: string, index: number) => {
        searchFrom.value.rules[index].content = val;
    };
    onMounted(() => {
        getData();
    });
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-data-table
            :single-line="false"
            :row-key="(rowData:any) => rowData.id"
            :columns="columns"
            :data="tableData"
            :loading="loading"></n-data-table>
        <div class="w-100% h-5 bg-light-500 mt-20 mb-20"></div>
        <n-form ref="formRef" :model="searchFrom" :rules="rules" label-placement="left" class="mt-25">
            <n-space>
                <n-form-item :label="$t('retention_days')" path="degradeDuePeriod" require-mark-placement="left">
                    <n-space vertical>
                        <n-input-number
                            v-model:value="searchFrom.degradeDuePeriod"
                            min="0"
                            :precision="0"
                            :show-button="false"
                            :placeholder="$t('please_enter_retention')"
                            class="!w-160">
                            <template #suffix>
                                {{ $t('days') }}
                            </template>
                        </n-input-number>
                        <div class="text-red-500 text-12">{{ $t('*friendly_reminder:') }}</div>
                    </n-space>
                </n-form-item>
                <n-form-item :label="$t('daily_reward_betting')" path="dailyRewardMultiplier" require-mark-placement="left">
                    <n-input-number
                        v-model:value="searchFrom.dailyRewardMultiplier"
                        :placeholder="$t('please_enter_daily')"
                        min="0"
                        :show-button="false"
                        :precision="3"
                        class="!w-160"></n-input-number>
                </n-form-item>
                <n-form-item :label="$t('upgrade_reward')" path="upgradeRewardMultiplier" require-mark-placement="left">
                    <n-input-number
                        v-model:value="searchFrom.upgradeRewardMultiplier"
                        :placeholder="$t('please_enter_upgrade')"
                        min="0"
                        :show-button="false"
                        :precision="3"
                        class="!w-160"></n-input-number>
                </n-form-item>
            </n-space>
            <div class="w-100% h-5 bg-light-500 mt-20 mb-20"></div>
            <n-space justify="space-between" class="mb-10">
                <span class="font-bold text-14">{{ $t('description_(configuration') }}</span>
                <div class="flex items-center">
                    <span>{{ $t('display_switch') }}：</span>
                    <n-switch v-model:value="searchFrom.displayToggle" :checked-value="1" :unchecked-value="0" :loading="switchLoading">
                        <template #checked>{{ $t('open') }}</template>
                        <template #unchecked>
                            <span class="text-gray-500">{{ $t('close') }}</span>
                        </template>
                    </n-switch>
                </div>
            </n-space>
            <n-form-item
                :label="item.languageName"
                require-mark-placement="left"
                :show-feedback="false"
                label-placement="top"
                label-width="100"
                v-for="(item, index) in searchFrom.rules"
                :key="index">
                <template #label>
                    <div class="flex items-center my-15">
                        <n-avatar :src="item.languageIcon" size="small" round />
                        <span class="ml-8 font-700">{{ item.languageName }}</span>
                    </div>
                </template>
                <div class="flex-col">
                    <CustomEditor :richData="item.content" @getData="value => getEditorData(value, index)" :readonly="readonly" />
                    <n-divider class="!mb-0" v-if="index < searchFrom.rules.length - 1"></n-divider>
                </div>
            </n-form-item>
            <div class="w-100% flex justify-center my-30">
                <n-button type="info" @click="saveConfig" :loading="btnLoading" v-auth="'save'">
                    <template #icon>
                        <TheIcon icon="ant-design:save-outlined" :size="16" />
                    </template>
                    {{ $t('save_configuration') }}
                </n-button>
            </div>
        </n-form>
    </CommonPage>
</template>

<style lang="scss" scoped>
    :deep(.w-e-full-screen-container) {
        z-index: 99999 !important;
    }
</style>
