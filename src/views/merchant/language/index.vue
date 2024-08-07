<script lang="tsx" setup>
    import { deleteSysLanguage, _postfindSysLanguageList, postupdateSysLanguage } from '@/api';
    import { IconButton, TheIcon } from '@/components/custom/index';
    import { useList, usePermission } from '@/hooks';
    import { DialogReactive, NAvatar, NButton, NSpace, NSwitch, type DataTableColumns } from 'naive-ui';
    import { addEditModal } from './components';

    const { t } = useI18n();
    const { hasPermission } = usePermission();

    const params = ref<Request_API.sysLanguageListParams>({
        pageNum: 1,
        pageSize: 20,
        languageName: '',
    });

    const {
        curItemdetail,
        showModel,
        dataList,
        tableLoading,
        searchLoading,
        resetLoading,
        handleMap,
        handleShowModal,
        handleQuery,
        handleReset,
        pagination,
        getData,
    } = useList<Request_API.sysLanguageListParams, Request_API.sysLanguageListRes>({
        params,
        queryMethod: _postfindSysLanguageList,
        handleOptions: [
            {
                event: 'delete',
                asyncFunction: deleteSysLanguage,
                text: '确定要删除数据吗',
                successText: '操作成功',
            },
        ],
    });

    const columns: DataTableColumns<Request_API.sysLanguageListRes> = [
        {
            title: t('语言图标'),
            key: 'currencyIcon',
            align: 'center',
            width: 150,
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
            width: 120,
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
        {
            title: t('创建人'),
            key: 'createdBy',
            align: 'center',
        },
        {
            title: t('创建时间'),
            key: 'createdTime',
            align: 'center',
        },
        {
            title: t('最后操作人'),
            key: 'updatedBy',
            align: 'center',
        },
        {
            title: t('最后操作时间'),
            key: 'updatedTime',
            align: 'center',
        },
        {
            title: t('操作'),
            key: 'index',
            align: 'center',
            width: 140,
            render(row) {
                return (
                    <NSpace justify="center">
                        <IconButton
                            text={t('编辑')}
                            icon="ant-design:edit-outlined"
                            type="primary"
                            onClick={() => handleShowModal(row)}
                            auth="language:edit"
                        />
                        <IconButton
                            text={t('删除')}
                            icon="ant-design:delete-outlined"
                            type="error"
                            onClick={() => handleMap.delete({ params: { id: row.id } })}
                            auth="language:delete"
                        />
                    </NSpace>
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
                    await postupdateSysLanguage({ params: { id: row.id, isEnabled: Boolean(!row.isEnabled) } });
                    row.isEnabled = Boolean(!row.isEnabled);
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
            <n-button type="info" @click="handleShowModal()" v-auth="'language:add'">
                <template #icon>
                    <TheIcon icon="ant-design:plus-circle-outlined" :size="16" />
                </template>
                {{ $t('新增') }}
            </n-button>
        </n-space>
        <CustomdataTable :pagination="pagination" :single-line="false" :loading="tableLoading" :columns="columns" :data="dataList" />
        <addEditModal v-model:show="showModel" :curItemdetail="curItemdetail" @getData="getData" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
