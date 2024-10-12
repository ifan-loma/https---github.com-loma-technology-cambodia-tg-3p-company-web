<script lang="ts" setup>
    import { type DataTableColumns } from 'naive-ui';

    import { useUserStore } from '@/store';

    const { t } = useI18n();

    const userStore = useUserStore();

    const langConfigColumn: DataTableColumns<Request_API.langConfigResult> = [
        {
            title: t('语言名称'),
            key: 'name',
            align: 'center',
            render: row => {
                return row.nameEn === 'zh' ? row.name : row.nameEn;
            },
        },
        {
            title: t('创建人'),
            key: 'createBy',
            align: 'center',
        },
        {
            title: t('创建时间'),
            key: 'createTime',
            align: 'center',
        },
        {
            title: t('更新时间'),
            key: 'updateTime',
            align: 'center',
        },
    ];
</script>

<template>
    <n-card :title="$t('客户端支持语种配置')">
        <n-data-table :single-line="false" size="small" :columns="langConfigColumn" :data="userStore.getsysLanguage" scroll-x="780" :remote="true">
            <template #empty>
                <n-empty :description="$t('无数据')" />
            </template>
        </n-data-table>
    </n-card>
</template>

<style lang="scss" scoped></style>
