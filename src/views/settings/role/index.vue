<script lang="tsx" setup>
    import { NButton, NSpace, type DataTableColumns } from 'naive-ui';

    import { deleteRoleById, getMenus, getRolesList } from '@/api';
    import { IconButton, TheIcon } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import { addEditModal } from './components';

    const { t } = useI18n();

    const params = ref<Partial<Request_API.roleResultParams>>({
        name: null,
        idType: 1,
        pageNum: 1,
        pageSize: 20,
    });

    const menus = ref<Request_API.menuResult[]>([]);

    const columns: DataTableColumns<Request_API.roleResult> = [
        {
            title: t('角色名称'),
            key: 'roleName',
            align: 'center',
            width: 150,
            fixed: 'left',
        },
        {
            title: t('角色描述'),
            key: 'remarks',
            align: 'center',
            width: 350,
            ellipsis: { tooltip: true },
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
            key: 'updatedBy',
            align: 'center',
            width: 150,
        },
        {
            title: t('更新时间'),
            key: 'updatedTime',
            align: 'center',
            width: 200,
        },

        {
            title: t('操作'),
            key: 'operate',
            align: 'center',
            width: 100,
            fixed: 'right',
            render(rowData) {
                return (
                    <NSpace justify="center">
                        <IconButton
                            text={t('编辑')}
                            icon="ant-design:edit-outlined"
                            type="primary"
                            onClick={() => handleShowModal(rowData)}
                            auth="edit"
                        />
                        <IconButton
                            text={t('删除')}
                            icon="ant-design:delete-outlined"
                            type="error"
                            onClick={() => handleMap.delete(rowData.id)}
                            auth="delete"
                        />
                    </NSpace>
                );
            },
        },
    ];

    const {
        curItemdetail,
        showModel,
        dataList,
        tableLoading,
        searchLoading,
        resetLoading,
        pagination,
        handleMap,
        handleQuery,
        handleReset,
        handleShowModal,
        getData,
    } = useList<Partial<Request_API.roleResultParams>, Request_API.roleResult>({
        params,
        queryMethod: getRolesList,
        handleOptions: [
            {
                event: 'delete',
                asyncFunction: deleteRoleById,
                text: '确定要删除数据吗',
                successText: '操作成功',
            },
        ],
    });

    const _getAllMenus = async () => {
        const { datas } = await getMenus({ params: { platformType: 2 } });
        menus.value = datas as any;
    };

    _getAllMenus();
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('角色名称')">
                <CustomInput type="text" v-model:value="params.name" :placeholder="$t('请输入角色名称')" />
            </n-form-item>
            <n-button type="success" @click="handleQuery" :loading="searchLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('查询') }}
            </n-button>
            <n-button @click="handleReset" type="warning" :loading="resetLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('重置') }}
            </n-button>
            <n-button type="info" @click="handleShowModal()" v-auth="'add'">
                <template #icon>
                    <TheIcon icon="ant-design:plus-circle-outlined" :size="16" />
                </template>
                {{ $t('新增角色') }}
            </n-button>
        </n-space>
        <CustomdataTable :loading="tableLoading" :columns="columns" :data="dataList" :pagination="pagination" />
        <addEditModal v-model:show="showModel" :curItemdetail="curItemdetail" :menus="menus" @getData="getData" />
    </CommonPage>
</template>
