<script lang="tsx" setup>
    import { type DataTableColumns, NButton, NSpace } from 'naive-ui';
    import { TheIcon, IconButton } from '@/components/custom/index';
    import { addModal } from './components';
    import { geteventAcitivity, deleteEventActivity } from '@/api';
    import { useList } from '@/hooks';

    const { t } = useI18n();

    const params = ref<any>({
        activityName: '',
        pageNum: 1,
        pageSize: 20,
    });

    const {
        showModel,
        dataList,
        tableLoading,
        searchLoading,
        resetLoading,
        pagination,
        handleMap,
        handleShowModal,
        handleQuery,
        handleReset,
        getData,
    } = useList<any, Request_API.listEventActivityRes>({
        params,
        queryMethod: geteventAcitivity,
        handleOptions: [
            {
                event: 'delete',
                asyncFunction: deleteEventActivity,
                text: '确定要删除数据吗',
                successText: '操作成功',
            },
        ],
    });

    const columns: DataTableColumns<Request_API.listEventActivityRes> = [
        {
            title: t('活动种类'),
            key: 'activityName',
            align: 'center',
            width: 150,
            fixed: 'left',
        },

        {
            title: t('创建人'),
            key: 'createdBy',
            align: 'center',
            width: 150,
        },
        {
            title: t('创建时间'),
            key: 'createdTime',
            align: 'center',
            width: 200,
        },
        {
            title: t('最后操作人'),
            key: 'createdBy',
            align: 'center',
            width: 150,
        },
        {
            title: t('最后操作时间'),
            key: 'updatedTime',
            align: 'center',
            width: 200,
        },
        {
            title: t('描述'),
            key: 'remarks',
            align: 'center',
            width: 200,
            ellipsis: { tooltip: true },
        },
        {
            title: t('操作'),
            key: 'index',
            align: 'center',
            width: 100,
            fixed: 'right',
            render(row) {
                return (
                    <NSpace justify="center">
                        <IconButton text={t('删除')} icon="ant-design:delete-outlined" type="error" onClick={() => handleMap.delete(row.id)} />
                    </NSpace>
                );
            },
        },
    ];
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('活动种类')">
                <n-input v-model:value="params.activityName" />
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
        <CustomdataTable fixedWidth :pagination="pagination" :single-line="false" :loading="tableLoading" :columns="columns" :data="dataList" />
        <addModal v-model:show="showModel" @getData="getData" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
