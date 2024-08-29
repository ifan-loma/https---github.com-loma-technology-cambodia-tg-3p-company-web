<script lang="tsx" setup>
    import { _postfindSysLanguageList, postupdateSysLanguage } from '@/api';
    import { TheIcon } from '@/components/custom/index';
    import { useList, usePermission } from '@/hooks';
    import { DialogReactive, NAvatar, NButton, NSpace, NSwitch, type DataTableColumns } from 'naive-ui';

    const { t } = useI18n();
    const { hasPermission } = usePermission();

    const params = ref<Request_API.sysLanguageListParams>({
        languageName: '',
    });

    const { dataList, tableLoading, searchLoading, resetLoading, handleQuery, handleReset, getData } = useList<
        Request_API.sysLanguageListParams,
        Request_API.sysLanguageListRes
    >({
        params,
        queryMethod: _postfindSysLanguageList,
    });

    const columns: DataTableColumns = [
        {
            title: t('语言图标'),
            key: 'currencyIcon',
            align: 'center',
            render(row) {
                return <NAvatar src={row.languageIcon} round size={22}></NAvatar>;
            },
        },
        {
            title: t('语言名称'),
            key: 'languageName',
            align: 'center',
        },
        {
            title: t('语言编码'),
            key: 'languageCode',
            align: 'center',
        },
        {
            title: t('状态'),
            key: 'isEnabled',
            align: 'center',
            render(row: any) {
                return hasPermission('language:status') ? (
                    <NSwitch value={Boolean(row.isEnabled)} onUpdateValue={() => handleStatus(row)}>
                        {{ checked: () => t('开启'), unchecked: () => t('禁用') }}
                    </NSwitch>
                ) : (
                    <NButton text color={row.isEnabled ? '#18A058' : '#d03050'}>
                        {{ default: () => (row.isEnabled ? t('开启') : t('禁用')) }}
                    </NButton>
                );
            },
        },
    ];

    const handleStatus = (row: any) => {
        const text = row.isEnabled ? t('是否要禁用该语言') + '?' : t('是否要启用该语言') + '?';

        const type = row.isEnabled ? 'error' : 'success';

        const dialog = window.$dialog?.create({
            type,
            title: t('提示'),
            content: text,
            positiveText: t('确定'),
            negativeText: t('取消'),
            onPositiveClick: async () => {
                dialog.loading = true;
                try {
                    await postupdateSysLanguage({
                        params: {
                            merchantId: row.merchantId,
                            langId: row.langId,
                            isEnabled: row.isEnabled === 1 ? 0 : 1,
                        },
                    });
                    row.isEnabled = row.isEnabled === 1 ? 0 : 1;
                    window.$notification?.success({ title: t('操作成功'), duration: 1000 });
                    getData();
                } finally {
                    dialog.loading = false;
                    row.loading = false;
                }
            },
        }) as DialogReactive;
    };
</script>

<template>
    <CommonPage>
        <n-space inline class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('语言名称')">
                <CustomInput v-model:value="params.languageName" />
            </n-form-item>
            <n-button type="success" @click="handleQuery" :loading="searchLoading" v-auth="'language:query'">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('查询') }}
            </n-button>
            <n-button @click="handleReset" type="warning" :loading="resetLoading" v-auth="'language:query'">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('重置') }}
            </n-button>
        </n-space>
        <CustomdataTable :single-line="false" :loading="tableLoading" :columns="columns" :data="dataList" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
