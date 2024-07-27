<script lang="tsx" setup>
    import { useLoading } from '@/hooks';

    import { memberCheckByIp, memberCheckByBank } from './components';

    const { loading: searchLoading, setLoading: setSearchLoading } = useLoading();
    const { loading: resetLoading, setLoading: setResetLoading } = useLoading();

    const { t } = useI18n();

    const checkType = ref(1);
    const checkValue = ref('');
    const componentRef = ref();

    //反查类型
    const BACKCHECKTYPE = [
        {
            label: t('IP地址'),
            value: 1,
        },
        {
            label: t('银行卡号'),
            value: 2,
        },
    ];

    const selectChangehandle = (val: any) => {
        checkType.value = val;
        checkValue.value = '';
    };

    const handleQuery = async () => {
        setSearchLoading(true);
        try {
            await componentRef.value.handleQuery();
        } finally {
            setSearchLoading(false);
        }
    };

    const handleReset = async () => {
        setResetLoading(true);
        try {
            await componentRef.value.handleReset();
        } finally {
            setResetLoading(false);
        }
    };
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false">
                <n-input-group>
                    <n-select
                        :placeholder="$t('请选择反查类型')"
                        v-model:value="checkType"
                        :on-update:value="selectChangehandle"
                        :options="BACKCHECKTYPE"
                        class="w-140" />
                    <n-input v-model:value="checkValue" :placeholder="checkType === 1 ? $t('请输入IP') : $t('请输入银行卡号')" class="!w-260" />
                </n-input-group>
            </n-form-item>
            <n-button type="primary" @click="handleQuery" :loading="searchLoading">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('查询') }}
            </n-button>
            <n-button @click="handleReset" type="warning" :loading="resetLoading">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('重置') }}
            </n-button>
        </n-space>
        <component :is="checkType === 1 ? memberCheckByIp : memberCheckByBank" ref="componentRef"></component>
    </CommonPage>
</template>

<style lang="scss" scoped></style>
