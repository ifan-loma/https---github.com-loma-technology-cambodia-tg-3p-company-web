<script lang="tsx" setup>
    import { type DataTableColumns, NButton, NSpace } from 'naive-ui';
    import { TheIcon, IconButton } from '@/components/custom/index';
    import { addEditModal } from './components';
    import { postfindSysLanguageList, deleteSysLanguage } from '@/api';
    import { useList } from '@/hooks';

    const { t } = useI18n();

    const params = ref<Request_API.sysLanguageListParams>({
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
        getData,
    } = useList<Request_API.sysLanguageListParams, Request_API.sysLanguageListRes>({
        params,
        queryMethod: postfindSysLanguageList,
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
            width: 100,
            render(row) {
                return (
                    <NSpace justify="center">
                        <IconButton text={t('编辑')} icon="ant-design:edit-outlined" type="primary" onClick={() => handleShowModal(row)} />
                        <IconButton
                            text={t('删除')}
                            icon="ant-design:delete-outlined"
                            type="error"
                            onClick={() => handleMap.delete({ params: { id: row.id } })}
                        />
                    </NSpace>
                );
            },
        },
    ];
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('支持语言')">
                <n-input v-model:value="params.languageName" />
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
            <n-button type="info" @click="handleShowModal()">
                <template #icon>
                    <TheIcon icon="ant-design:plus-circle-outlined" :size="16" />
                </template>
                {{ $t('新增') }}
            </n-button>
        </n-space>
        <CustomdataTable :single-line="false" :loading="tableLoading" :columns="columns" :data="dataList" />
        <addEditModal v-model:show="showModel" :curItemdetail="curItemdetail" @getData="getData" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
