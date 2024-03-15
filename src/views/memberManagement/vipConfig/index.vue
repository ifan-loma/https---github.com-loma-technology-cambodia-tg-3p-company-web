<!--
 * @Author: your name
 * @Date: 2024-03-04 16:28:09
 * @LastEditors: your name
 * @LastEditTime: 2024-03-15 11:57:14
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\memberManagement\vipConfig\index.vue
-->
<script lang="tsx" setup>
    import { postMerchantVipManagementLanguages } from '@/api';
    import { useLoading } from '@/hooks';
    import { NSpace, NSwitch } from 'naive-ui';

    const { t } = useI18n();

    interface paramsType {
        userId: string;
        checked: boolean;
    }

    const { setLoading } = useLoading();
    const searchFrom = ref<paramsType>({
        userId: '',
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
    const tableData = ref([
        {
            name: '*晋级有效流水',
            VIP1: 0,
            VIP2: 1000,
            VIP3: 2000,
            VIP4: 3000,
            VIP5: 4000,
            VIP6: 5000,
            VIP7: 6000,
            VIP8: 7000,
            VIP9: 8000,
            VIP10: 9000,
            status: true,
            loading: false,
        },
        {
            name: '*晋级累计存款',
            VIP1: 0,
            VIP2: 1000,
            VIP3: 2000,
            VIP4: 3000,
            VIP5: 4000,
            VIP6: 5000,
            VIP7: 6000,
            VIP8: 7000,
            VIP9: 8000,
            VIP10: 9000,
            status: false,
            loading: false,
        },
        {
            name: '*保级有效流水',
            VIP1: 0,
            VIP2: 1000,
            VIP3: 2000,
            VIP4: 3000,
            VIP5: 4000,
            VIP6: 5000,
            VIP7: 6000,
            VIP8: 7000,
            VIP9: 8000,
            VIP10: 9000,
            status: false,
            loading: false,
        },
        {
            name: '*每日奖励',
            VIP1: 0,
            VIP2: 1000,
            VIP3: 2000,
            VIP4: 3000,
            VIP5: 4000,
            VIP6: 5000,
            VIP7: 6000,
            VIP8: 7000,
            VIP9: 8000,
            VIP10: 9000,
            status: false,
            loading: false,
        },
        {
            name: '*晋级奖励',
            VIP1: 0,
            VIP2: 1000,
            VIP3: 2000,
            VIP4: 3000,
            VIP5: 4000,
            VIP6: 5000,
            VIP7: 6000,
            VIP8: 7000,
            VIP9: 8000,
            VIP10: 9000,
            status: false,
            loading: false,
        },
    ]);

    const rules = {
        userId: [{ required: true, trigger: ['blur', 'input'], message: '请输入 inputValue' }],
    };

    const getData = async () => {
        setLoading(true);
        try {
            const res = await postMerchantVipManagementLanguages();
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
        <n-form ref="formRef" :model="searchFrom" :rules="rules" label-placement="left" label-width="160" class="mt-10">
            <n-form-item :label="$t('保级天数')" path="userId" require-mark-placement="left">
                <n-input v-model:value="searchFrom.userId" :placeholder="$t('请输入')" class="!w-240">
                    <template #suffix>
                        {{ $t('天') }}
                    </template>
                </n-input>
                <span class="text-red-500 pl-10">{{ $t('温馨提示：玩家需要在设定的天数内完成指定的流水指标') }}</span>
            </n-form-item>
            <n-form-item :label="$t('每日奖励打码倍率')" path="userId" require-mark-placement="left">
                <n-input v-model:value="searchFrom.userId" :placeholder="$t('请输入')" class="!w-240"></n-input>
            </n-form-item>
            <n-form-item :label="$t('升级奖励打码倍率')" path="userId" require-mark-placement="left">
                <n-input v-model:value="searchFrom.userId" :placeholder="$t('请输入')" class="!w-240"></n-input>
            </n-form-item>
            <n-form-item :label="$t('显示开关')" require-mark-placement="left">
                <n-switch v-model:value="searchFrom.checked">
                    <template #checked>{{ $t('开启') }}</template>
                    <template #unchecked>{{ $t('关闭') }}</template>
                </n-switch>
            </n-form-item>
            <span class="mb-20">{{ $t('说明（配置前端vip页面的说明信息，支持多种语言）：') }}</span>
            <n-form-item :label="$t('中文') + '：'" require-mark-placement="left" label-placement="top" label-width="100">
                <n-input type="textarea" rows="6" show-count></n-input>
            </n-form-item>
            <n-form-item :label="$t('英文') + '：'" require-mark-placement="left" label-placement="top" label-width="100">
                <n-input type="textarea" rows="6" show-count></n-input>
            </n-form-item>
            <n-form-item :label="$t('马来文') + '：'" require-mark-placement="left" label-placement="top" label-width="100">
                <n-input type="textarea" rows="6" show-count></n-input>
            </n-form-item>
            <n-form-item :label="$t('泰语') + '：'" require-mark-placement="left" label-placement="top" label-width="100">
                <n-input type="textarea" rows="6" show-count></n-input>
            </n-form-item>
            <n-form-item :label="$t('柬埔寨语') + '：'" require-mark-placement="left" label-placement="top" label-width="100">
                <n-input type="textarea" rows="6" show-count></n-input>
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
