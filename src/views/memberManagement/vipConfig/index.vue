<!--
 * @Author: your name
 * @Date: 2024-03-04 16:28:09
 * @LastEditors: your name
 * @LastEditTime: 2024-03-27 11:53:19
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\memberManagement\vipConfig\index.vue
-->
<script lang="tsx" setup>
    import { getVipManageconfig, updateVipManagementConfig, vipManagementConfigPut } from '@/api';
    import { FormInst, NButton, NInputNumber, NSpace, NSwitch } from 'naive-ui';
    import { defineComponent, h, nextTick, ref } from 'vue';

    const { t } = useI18n();
    const formRef = ref<FormInst | null>(null);
    const loading = ref(false); //表格LOADING
    const btnLoading = ref(false); //保存配置LOADING
    const switchLoading = ref(false); //控制语言总开关保存配置LOADING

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

    const getDataIndex = (key: any) => {
        return tableData.value.findIndex(item => item.id === key);
    };

    const createColumns = ({ handleUpdateValue }: { handleUpdateValue: (rowData: any) => void }) => {
        return [
            {
                key: 'name',
                title: t('VIP等级'),
                align: 'center',
                render(rowData: any) {
                    switch (rowData.name) {
                        case 'turnover_promotion':
                            return '*' + t('晋级有效流水');
                        case 'deposits_promotion':
                            return '*' + t('晋级累计存款');
                        case 'flow_relegation':
                            return '*' + t('保级有效流水');
                        case 'daily_rewards':
                            return '*' + t('每日奖励');
                        case 'promotion_rewards':
                            return '*' + t('晋级奖励');
                    }
                },
            },
            {
                key: 'vipOne',
                title: 'VIP1',
                align: 'center',
                render(row: any) {
                    const index = getDataIndex(row.id);
                    console.log(index);
                    return h(ShowOrEdit, {
                        value: row.vipOne,
                        onUpdateValue(v: any) {
                            tableData.value[index].vipOne = v;
                        },
                    });
                },
            },
            {
                key: 'vipTwo',
                title: 'VIP2',
                align: 'center',
                render(row: any) {
                    const index = getDataIndex(row.id);
                    console.log(index);
                    return h(ShowOrEdit, {
                        value: row.vipTwo,
                        onUpdateValue(v: any) {
                            tableData.value[index].vipTwo = v;
                        },
                    });
                },
            },
            {
                key: 'vipThree',
                title: 'VIP3',
                align: 'center',
                render(row: any) {
                    const index = getDataIndex(row.id);
                    console.log(index);
                    return h(ShowOrEdit, {
                        value: row.vipThree,
                        onUpdateValue(v: any) {
                            tableData.value[index].vipThree = v;
                        },
                    });
                },
            },
            {
                key: 'vipFour',
                title: 'VIP4',
                align: 'center',
                render(row: any) {
                    const index = getDataIndex(row.id);
                    console.log(index);
                    return h(ShowOrEdit, {
                        value: row.vipFour,
                        onUpdateValue(v: any) {
                            tableData.value[index].vipFour = v;
                        },
                    });
                },
            },
            {
                key: 'vipFive',
                title: 'VIP5',
                align: 'center',
                render(row: any) {
                    const index = getDataIndex(row.id);
                    console.log(index);
                    return h(ShowOrEdit, {
                        value: row.vipFive,
                        onUpdateValue(v: any) {
                            tableData.value[index].vipFive = v;
                        },
                    });
                },
            },
            {
                key: 'vipSix',
                title: 'VIP6',
                align: 'center',
                render(row: any) {
                    const index = getDataIndex(row.id);
                    console.log(index);
                    return h(ShowOrEdit, {
                        value: row.vipSix,
                        onUpdateValue(v: any) {
                            tableData.value[index].vipSix = v;
                        },
                    });
                },
            },
            {
                key: 'vipSeven',
                title: 'VIP7',
                align: 'center',
                render(row: any) {
                    const index = getDataIndex(row.id);
                    console.log(index);
                    return h(ShowOrEdit, {
                        value: row.vipSeven,
                        onUpdateValue(v: any) {
                            tableData.value[index].vipSeven = v;
                        },
                    });
                },
            },
            {
                key: 'vipEight',
                title: 'VIP8',
                align: 'center',
                render(row: any) {
                    const index = getDataIndex(row.id);
                    console.log(index);
                    return h(ShowOrEdit, {
                        value: row.vipEight,
                        onUpdateValue(v: any) {
                            tableData.value[index].vipEight = v;
                        },
                    });
                },
            },
            {
                key: 'vipNine',
                title: 'VIP9',
                align: 'center',
                render(row: any) {
                    const index = getDataIndex(row.id);
                    console.log(index);
                    return h(ShowOrEdit, {
                        value: row.vipNine,
                        onUpdateValue(v: any) {
                            tableData.value[index].vipNine = v;
                        },
                    });
                },
            },
            {
                key: 'vipTen',
                title: 'VIP10',
                align: 'center',
                render(row: any) {
                    const index = getDataIndex(row.id);
                    console.log(index);
                    return h(ShowOrEdit, {
                        value: row.vipTen,
                        onUpdateValue(v: any) {
                            tableData.value[index].vipTen = v;
                        },
                    });
                },
            },
            {
                title: t('显示开关'),
                align: 'center',
                render(rowData: any) {
                    return (
                        <NSpace justify="center">
                            {rowData.displaySwitch === 1 ? (
                                <NButton type="success" text>
                                    {t('启用')}
                                </NButton>
                            ) : (
                                <NButton type="error" text>
                                    {t('禁用')}
                                </NButton>
                            )}

                            <NSwitch
                                checked-value={1}
                                unchecked-value={0}
                                v-model:value={rowData.displaySwitch}
                                loading={rowData.loading}
                                onUpdateValue={() => handleUpdateValue(rowData)}></NSwitch>
                        </NSpace>
                    );
                },
            },
        ];
    };
    const columns = createColumns({
        handleUpdateValue: async (rowData: any) => {
            rowData.loading = true;
            try {
                await vipManagementConfigPut({ params: rowData });
                window.$notification?.success({ title: t('操作成功'), duration: 1500 });
            } catch (error) {
                console.log(error);
            } finally {
                rowData.loading = false;
            }
        },
    });

    const ShowOrEdit = defineComponent({
        props: {
            value: [String, Number],
            onUpdateValue: [Function, Array] as any,
        },
        setup(props) {
            const isEdit = ref(false);
            const inputRef = ref(null) as any;
            const inputValue = ref(props.value);
            function handleOnClick() {
                isEdit.value = true;
                nextTick(() => {
                    inputRef.value.focus();
                });
            }
            function handleChange() {
                props.onUpdateValue(inputValue.value);
                isEdit.value = false;
            }
            return () =>
                h(
                    'div',
                    {
                        style: 'min-height: 16px;',
                        onClick: handleOnClick,
                    },
                    isEdit.value ? (
                        <NInputNumber
                            size="small"
                            min={0}
                            ref={inputRef}
                            autofocus={true}
                            v-model:value={inputValue.value}
                            onUpdateValue={(v: number) => {
                                inputValue.value = v;
                            }}
                            onBlur={handleChange}
                        />
                    ) : (
                        props.value
                    ),
                );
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

    const updateEditorData = (value: string, index: number) => {
        languageList.value[index].content = value;
    };

    onMounted(() => {
        getData();
    });
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-data-table :row-key="(rowData:any) => rowData.id" :columns="columns" :data="tableData" :loading="loading"></n-data-table>
        <div class="w-100% h-5 bg-light-500 mt-20 mb-20"></div>
        <n-form ref="formRef" :model="searchFrom" :rules="rules" label-placement="left" class="mt-25">
            <n-space justify="space-between">
                <n-form-item label-width="auto" :label="$t('保级天数')" path="degradeDuePeriod" require-mark-placement="left">
                    <n-space vertical>
                        <n-input-number
                            v-model:value="searchFrom.degradeDuePeriod"
                            min="0"
                            :precision="0"
                            :placeholder="$t('请输入保级天数')"
                            class="!w-220">
                            <template #suffix>
                                {{ $t('天') }}
                            </template>
                        </n-input-number>
                        <div class="text-red-500 text-12">{{ $t('*温馨提示：玩家需要在设定的天数内完成指定的流水指标') }}</div>
                    </n-space>
                </n-form-item>
                <n-form-item label-width="140" :label="$t('每日奖励打码倍率')" path="dailyRewardMultiplier" require-mark-placement="left">
                    <n-input-number
                        v-model:value="searchFrom.dailyRewardMultiplier"
                        :placeholder="$t('请输入每日奖励打码倍率')"
                        min="0"
                        :precision="0"
                        class="!w-220"></n-input-number>
                </n-form-item>
                <n-form-item label-width="140" :label="$t('升级奖励打码倍率')" path="upgradeRewardMultiplier" require-mark-placement="left">
                    <n-input-number
                        v-model:value="searchFrom.upgradeRewardMultiplier"
                        :placeholder="$t('请输入升级奖励打码倍率')"
                        min="0"
                        :precision="0"
                        class="!w-220"></n-input-number>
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
                <CustomEditor :value="item.content ?? ''" :height="300" :disabled="false" @update:value="value => updateEditorData(value, index)" />
            </n-form-item>
            <n-form-item>
                <n-button type="info" @click="saveConfig" :loading="btnLoading">
                    <template #icon>
                        <TheIcon icon="ant-design:save-outlined" :size="16" />
                    </template>
                    {{ $t('保存配置') }}
                </n-button>
            </n-form-item>
        </n-form>
    </CommonPage>
</template>
