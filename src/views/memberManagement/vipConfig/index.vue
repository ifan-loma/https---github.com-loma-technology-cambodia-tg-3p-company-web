<!--
 * @Author: your name
 * @Date: 2024-03-04 16:28:09
 * @LastEditors: your name
 * @LastEditTime: 2024-03-15 19:21:17
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\memberManagement\vipConfig\index.vue
-->
<script lang="tsx" setup>
    import { getVipManageconfig } from '@/api';
    import { useLoading } from '@/hooks';
    import { NSpace, NSwitch } from 'naive-ui';

    const { t } = useI18n();

    const { setLoading } = useLoading();
    const searchFrom = ref<Request_API.getVipManageconfigParams>({
        dailyRewardMultiplier: 0,
        degradeDuePeriod: 0,
        upgradeRewardMultiplier: 0,
        checked: true,
    });

    const createColumns = ({ handleUpdateValue }: { handleUpdateValue: (rowData: any) => void }) => {
        return [
            {
                key: 'name',
                title: t('VIP等级'),
                align: 'center',
            },
            {
                key: 'VIP1',
                title: t('VIP1'),
                align: 'center',
            },
            {
                key: 'VIP2',
                title: t('VIP2'),
                align: 'center',
            },
            {
                key: 'VIP3',
                title: t('VIP3'),
                align: 'center',
            },
            {
                key: 'VIP4',
                title: t('VIP4'),
                align: 'center',
            },
            {
                key: 'VIP5',
                title: t('VIP5'),
                align: 'center',
            },
            {
                key: 'VIP6',
                title: t('VIP6'),
                align: 'center',
            },
            {
                key: 'VIP7',
                title: t('VIP7'),
                align: 'center',
            },
            {
                key: 'VIP8',
                title: t('VIP8'),
                align: 'center',
            },
            {
                key: 'VIP9',
                title: t('VIP9'),
                align: 'center',
            },
            {
                key: 'VIP10',
                title: t('VIP10'),
                align: 'center',
            },
            {
                title: t('显示开关'),
                align: 'center',
                render(rowData: any) {
                    return (
                        <NSpace justify="center">
                            <NSwitch v-model:value={rowData.status} loading={rowData.loading} onUpdateValue={() => handleUpdateValue(rowData)} />
                        </NSpace>
                    );
                },
            },
        ];
    };
    const columns = createColumns({
        handleUpdateValue(rowData: any) {
            rowData.loading = true;
            setTimeout(() => {
                rowData.loading = false;
            }, 1500);
            console.log(rowData);
        },
    });
    // const tableName = [
    //     t('*晋级有效流水'),
    //     t('*晋级累计存款'),
    //     t('*保级有效流水'),
    //     t('*每日奖励'),
    //     t('*晋级奖励'),
    //     t('*晋级有效流水'),
    //     t('*晋级有效流水'),
    //     t('*晋级有效流水'),
    // ];

    interface tableDataType {
        name: string;
        VIP1: number;
        VIP2: number;
        VIP3: number;
        VIP4: number;
        VIP5: number;
        VIP6: number;
        VIP7: number;
        VIP8: number;
        VIP9: number;
        VIP10: number;
        status: number;
        loading: false;
    }
    const tableData = ref<tableDataType[]>([]);

    const rules = {
        dailyRewardMultiplier: [{ required: true, trigger: ['blur', 'input'], message: '请输入每日奖励打码倍率' }],
        degradeDuePeriod: [{ required: true, trigger: ['blur', 'input'], message: '请输入保级天数' }],
        upgradeRewardMultiplier: [{ required: true, trigger: ['blur', 'input'], message: '请输入升级奖励打码倍率' }],
    };

    const getData = async () => {
        setLoading(true);
        try {
            const res = await getVipManageconfig();
            console.log(res);
            searchFrom.value.dailyRewardMultiplier = res.datas.dailyRewardMultiplier;
            console.log(res);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    onMounted(() => {
        getData();
    });
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-data-table :columns="columns" :data="tableData"></n-data-table>
        <div class="w-100% h-5 bg-light-500 mt-20 mb-20"></div>
        <n-form ref="formRef" :model="searchFrom" :rules="rules" label-placement="left" class="mt-25">
            <n-space justify="space-between" class="">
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
                    <n-switch v-model:value="searchFrom.checked">
                        <template #checked>{{ $t('开启') }}</template>
                        <template #unchecked>{{ $t('关闭') }}</template>
                    </n-switch>
                </div>
            </n-space>

            <n-form-item :label="$t('中文') + '：'" require-mark-placement="left" label-placement="top" label-width="100">
                <n-input type="textarea" rows="6" maxlength="200" show-count></n-input>
            </n-form-item>
            <n-form-item :label="$t('英文') + '：'" require-mark-placement="left" label-placement="top" label-width="100">
                <n-input type="textarea" rows="6" maxlength="200" show-count></n-input>
            </n-form-item>
            <n-form-item :label="$t('马来文') + '：'" require-mark-placement="left" label-placement="top" label-width="100">
                <n-input type="textarea" rows="6" maxlength="200" show-count></n-input>
            </n-form-item>
            <n-form-item :label="$t('泰语') + '：'" require-mark-placement="left" label-placement="top" label-width="100">
                <n-input type="textarea" rows="6" maxlength="200" show-count></n-input>
            </n-form-item>
            <n-form-item :label="$t('柬埔寨语') + '：'" require-mark-placement="left" label-placement="top" label-width="100">
                <n-input type="textarea" rows="6" maxlength="200" show-count></n-input>
            </n-form-item>
            <n-form-item>
                <n-button type="info">
                    <template #icon>
                        <TheIcon icon="ant-design:save-outlined" :size="16" />
                    </template>
                    {{ $t('保存配置') }}
                </n-button>
            </n-form-item>
        </n-form>
    </CommonPage>
</template>
