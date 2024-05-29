<!--
 * @Author: your name
 * @Date: 2024-03-04 16:28:09
 * @LastEditors: your name
 * @LastEditTime: 2024-05-28 11:38:54
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\memberManagement\vipConfig\index.vue
-->
<script lang="tsx" setup>
    import { getVipManageconfig, updateVipManagementConfig, vipManagementConfigPut } from '@/api';
    import { FormInst, NButton, NInputNumber, NSpace, NSwitch } from 'naive-ui';

    import usePermission from '@/hooks/usePermission';

    const { t } = useI18n();
    const formRef = ref<FormInst | null>(null);
    const loading = ref(false); //表格LOADING
    const btnLoading = ref(false); //保存配置LOADING
    const switchLoading = ref(false); //控制语言总开关保存配置LOADING

    const { hasPermission } = usePermission();

    const rules = {
        dailyRewardMultiplier: [{ type: 'number', required: true, trigger: ['blur', 'change'], message: t('请输入每日奖励打码倍率') }],
        degradeDuePeriod: [{ type: 'number', required: true, trigger: ['blur', 'change'], message: t('请输入保级天数') }],
        upgradeRewardMultiplier: [{ type: 'number', required: true, trigger: ['blur', 'change'], message: t('请输入升级奖励打码倍率') }],
    };

    const searchFrom = ref<Request_API.getVipManageconfigParams>({
        dailyRewardMultiplier: 0,
        degradeDuePeriod: 0,
        upgradeRewardMultiplier: 0,
        displayToggle: 0,
    });

    const languageList = ref<Request_API.languageListType[]>([]);

    const createColumns = ({
        handleUpdateValue,
    }: {
        handleUpdateValue: (rowData: Request_API.configurations, key: string, index: number) => void;
    }) => {
        return [
            {
                key: 'vipLevelName',
                title: t('VIP等级'),
                align: 'center',
                width: 80,
                fixed: 'left',
            },
            {
                key: 'turnoverPromotion',
                title: t('晋级有效流水'),
                align: 'center',
                width: 120,
                render(row: any) {
                    return <NInputNumber show-button={false} min={0} v-model:value={row.turnoverPromotion} />;
                },
            },
            {
                key: 'turnoverPromotionVisibility',
                title: t('显示开关'),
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
                                {{ checked: () => t('开启'), unchecked: () => t('关闭') }}
                            </NSwitch>
                        </NSpace>
                    );
                },
            },
            {
                key: 'depositsPromotion',
                title: t('晋级累计存款'),
                align: 'center',
                width: 120,
                render(row: any) {
                    return <NInputNumber show-button={false} min={0} v-model:value={row.depositsPromotion} />;
                },
            },
            {
                key: 'depositsPromotionVisibility',
                title: t('显示开关'),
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
                                {{ checked: () => t('开启'), unchecked: () => t('关闭') }}
                            </NSwitch>
                        </NSpace>
                    );
                },
            },
            {
                key: 'flowRelegation',
                title: t('保级有效流水'),
                align: 'center',
                width: 120,
                render(row: any) {
                    return <NInputNumber show-button={false} min={0} v-model:value={row.flowRelegation} />;
                },
            },
            {
                key: 'flowRelegationVisibility',
                title: t('显示开关'),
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
                                {{ checked: () => t('开启'), unchecked: () => t('关闭') }}
                            </NSwitch>
                        </NSpace>
                    );
                },
            },

            {
                key: 'dailyRewards',
                title: t('每日奖励'),
                align: 'center',
                width: 120,
                render(row: any) {
                    return <NInputNumber show-button={false} min={0} v-model:value={row.dailyRewards} />;
                },
            },
            {
                key: 'dailyRewardsVisibility',
                title: t('显示开关'),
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
                                {{ checked: () => t('开启'), unchecked: () => t('关闭') }}
                            </NSwitch>
                        </NSpace>
                    );
                },
            },
            {
                key: 'promotionRewards',
                title: t('晋级奖励'),
                align: 'center',
                width: 120,
                render(row: any) {
                    return <NInputNumber show-button={false} min={0} v-model:value={row.promotionRewards} />;
                },
            },
            {
                key: 'promotionRewardsVisibility',
                title: t('显示开关'),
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
                                {{ checked: () => t('开启'), unchecked: () => t('关闭') }}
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
                window.$notification?.warning({ title: t('您没有权限。'), duration: 1500 });
                return;
            }
            rowData[`loading${index}`] = true;
            try {
                rowData[key] = rowData[key] === 1 ? 0 : 1;
                await vipManagementConfigPut({ params: rowData });
                window.$notification?.success({ title: t('操作成功'), duration: 1500 });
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
            languageList.value = res.datas.rules;
            searchFrom.value.displayToggle = res.datas.displayToggle;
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
            languageList.value.forEach(item => {
                item.isRequired = true;
            });
            await updateVipManagementConfig({
                params: {
                    configurations: tableData.value,
                    degradeDuePeriod: searchFrom.value.degradeDuePeriod,
                    dailyRewardMultiplier: searchFrom.value.dailyRewardMultiplier,
                    upgradeRewardMultiplier: searchFrom.value.upgradeRewardMultiplier,
                    rules: languageList.value,
                    displayToggle: searchFrom.value.displayToggle,
                },
            });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            getData();
        } finally {
            btnLoading.value = false;
        }
    };

    onMounted(() => {
        getData();
    });
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-data-table
            :min-height="600"
            :max-height="600"
            :single-line="false"
            :row-key="(rowData:any) => rowData.id"
            :columns="columns"
            :data="tableData"
            :loading="loading"></n-data-table>
        <div class="w-100% h-5 bg-light-500 mt-20 mb-20"></div>
        <n-form ref="formRef" :model="searchFrom" :rules="rules" label-placement="left" class="mt-25">
            <n-space>
                <n-form-item :label="$t('保级天数')" path="degradeDuePeriod" require-mark-placement="left">
                    <n-space vertical>
                        <n-input-number
                            v-model:value="searchFrom.degradeDuePeriod"
                            min="0"
                            :precision="0"
                            :show-button="false"
                            :placeholder="$t('请输入保级天数')"
                            class="!w-160">
                            <template #suffix>
                                {{ $t('天') }}
                            </template>
                        </n-input-number>
                        <div class="text-red-500 text-12">{{ $t('*温馨提示：玩家需要在设定的天数内完成指定的流水指标') }}</div>
                    </n-space>
                </n-form-item>
                <n-form-item :label="$t('每日奖励打码倍率')" path="dailyRewardMultiplier" require-mark-placement="left">
                    <n-input-number
                        v-model:value="searchFrom.dailyRewardMultiplier"
                        :placeholder="$t('请输入每日奖励打码倍率')"
                        min="0"
                        :show-button="false"
                        :precision="3"
                        class="!w-160"></n-input-number>
                </n-form-item>
                <n-form-item :label="$t('升级奖励打码倍率')" path="upgradeRewardMultiplier" require-mark-placement="left">
                    <n-input-number
                        v-model:value="searchFrom.upgradeRewardMultiplier"
                        :placeholder="$t('请输入升级奖励打码倍率')"
                        min="0"
                        :show-button="false"
                        :precision="3"
                        class="!w-160"></n-input-number>
                </n-form-item>
            </n-space>
            <div class="w-100% h-5 bg-light-500 mt-20 mb-20"></div>
            <n-space justify="space-between" class="mb-10">
                <span class="font-bold text-14">{{ $t('说明（配置前端vip页面的说明信息，支持多种语言）：') }}</span>
                <div class="flex items-center">
                    <span>{{ $t('显示开关') }}：</span>
                    <n-switch v-model:value="searchFrom.displayToggle" :checked-value="1" :unchecked-value="0" :loading="switchLoading">
                        <template #checked>{{ $t('开启') }}</template>
                        <template #unchecked>
                            <span class="text-gray-500">{{ $t('关闭') }}</span>
                        </template>
                    </n-switch>
                </div>
            </n-space>
            <n-form-item
                :label="item.languageCode + '：'"
                require-mark-placement="left"
                label-placement="top"
                label-width="100"
                v-for="(item, index) in languageList"
                :key="index">
                <CustomEditor v-model:value="item.content" />
            </n-form-item>
            <n-form-item>
                <n-button type="info" @click="saveConfig" :loading="btnLoading" v-auth="'save'">
                    <template #icon>
                        <TheIcon icon="ant-design:save-outlined" :size="16" />
                    </template>
                    {{ $t('保存配置') }}
                </n-button>
            </n-form-item>
        </n-form>
    </CommonPage>
</template>
