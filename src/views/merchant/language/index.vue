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
            title: t('language_icon'),
            key: 'currencyIcon',
            align: 'center',
            render(row) {
                return <NAvatar src={row.languageIcon} round size={22}></NAvatar>;
            },
        },
        {
            title: t('language_name'),
            key: 'languageName',
            align: 'center',
        },
        {
            title: t('language_code'),
            key: 'languageCode',
            align: 'center',
        },
        {
            title: t('status'),
            key: 'isEnabled',
            align: 'center',
            render(row: any) {
                return hasPermission('language:status') ? (
                    <NSwitch value={Boolean(row.isEnabled)} onUpdateValue={() => handleStatus(row)}>
                        {{ checked: () => t('open'), unchecked: () => t('disable') }}
                    </NSwitch>
                ) : (
                    <NButton text color={row.isEnabled ? '#18A058' : '#d03050'}>
                        {{ default: () => (row.isEnabled ? t('open') : t('disable')) }}
                    </NButton>
                );
            },
        },
    ];

    const handleStatus = (row: any) => {
        const text = row.isEnabled ? t('do_you_want') + '?' : t('do_you') + '?';

        const type = row.isEnabled ? 'error' : 'success';

        const dialog = window.$dialog?.create({
            type,
            title: t('tip'),
            content: text,
            positiveText: t('confirm_'),
            negativeText: t('cancel'),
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
                    window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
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
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('language_name')">
                <CustomInput v-model:value="params.languageName" />
            </n-form-item>
            <n-button type="success" @click="handleQuery" :loading="searchLoading" v-auth="'language:query'">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('query') }}
            </n-button>
            <n-button @click="handleReset" type="warning" :loading="resetLoading" v-auth="'language:query'">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('reset') }}
            </n-button>
        </n-space>
        <CustomdataTable :single-line="false" :loading="tableLoading" :columns="columns" :data="dataList" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
