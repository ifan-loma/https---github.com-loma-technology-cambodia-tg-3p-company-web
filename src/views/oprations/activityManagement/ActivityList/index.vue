<script lang="ts" setup>
    const { t } = useI18n();
    const defaultActivity = ref(1);

    const activityList = [
        { value: 1, label: t('幸运转盘The Lucky Wheel') },
        { value: 2, label: t('充值送top-up bonus') },
        { value: 3, label: t('注册送registration bonus ') },
        { value: 4, label: t('首存活动first deposit activity ') },
        { value: 5, label: t('单一api竞赛活动Single api contest activity ') },
        { value: 6, label: t('单一api流水活动Single api statement activity ') },
    ];
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space vertical class="mb-10">
            <n-space inline>
                <h1 class="text-20">{{ $t('活动模板') }}:</h1>

                <n-select class="w-180" type="text" v-model:value="defaultActivity" :placeholder="$t('请输入')" :options="activityList" />
                <n-button class="mr-2" type="success">
                    <template #icon>
                        <TheIcon icon="ant-design:check-circle-outlined" />
                    </template>
                    {{ $t('全部保存') }}
                </n-button>
            </n-space>
        </n-space>
    </CommonPage>
</template>

<style lang="scss" scoped></style>
