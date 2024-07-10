<script lang="tsx" setup>
    import { deleteMenu, getMenus } from '@/api';
    import { IconButton, TheIcon } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import { noSideSpace } from '@/utils/common';
    import { NButton, NSpace, NTag, type DataTableColumns } from 'naive-ui';
    import { addEditModal } from './components';

    const { t } = useI18n();

    // const TYPE_OPTIONS = [
    //     {
    //         label: t('全部'),
    //         value: '',
    //     },
    //     {
    //         label: t('栏目'),
    //         value: 'C',
    //     },
    //     {
    //         label: t('页面'),
    //         value: 'P',
    //     },
    // ];

    const STATUS_OPTIONS = [
        {
            label: t('全部'),
            value: '',
        },
        {
            label: t('正常'),
            value: 1,
        },
        {
            label: t('停用'),
            value: 0,
        },
    ];

    const params = ref({
        name: '',
        type: '',
        isEnabled: '',
        platformType: 2,
    });

    const columns: DataTableColumns<Request_API.menuResult> = [
        {
            title() {
                return <div class="text-center">{t('菜单名称')}</div>;
            },
            key: 'name',
            width: 240,
            fixed: 'left',
        },
        {
            title: t('图标'),
            key: 'iconurl',
            width: 50,
            align: 'center',
            render(row) {
                return row.iconurl ? <TheIcon icon={`ant-design:${row.iconurl}`} size={20}></TheIcon> : '-';
            },
        },

        {
            title: t('菜单url'),
            key: 'url',
            width: 240,
            align: 'center',
            ellipsis: {
                tooltip: true,
            },
            resizable: true,
        },
        {
            title: t('授权标识'),
            key: 'authorizationId',
            width: 200,
            align: 'center',
            resizable: true,
        },
        {
            title: t('菜单类型'),
            key: 'menuType',
            width: 100,
            align: 'center',
            render(row) {
                return row.menuType === 'C' ? (
                    <NButton size="small" dashed type="primary">
                        {t('栏目')}
                    </NButton>
                ) : row.menuType === 'P' ? (
                    <NButton size="small" dashed type="info">
                        {t('页面')}
                    </NButton>
                ) : (
                    <NButton size="small" dashed type="error">
                        {t('按钮')}
                    </NButton>
                );
            },
        },
        {
            title: t('状态'),
            key: 'isEnabled',
            width: 100,
            align: 'center',
            render(row) {
                return row.isEnabled ? (
                    <NTag round type="success">
                        {t('正常')}
                    </NTag>
                ) : (
                    <NTag round type="error">
                        {t('停用')}
                    </NTag>
                );
            },
        },
        {
            title: t('排序'),
            key: 'sort',
            width: 80,
            align: 'center',
        },
        {
            title: t('显示'),
            key: 'visible',
            width: 80,
            align: 'center',
            render(row) {
                return row.visible ? (
                    <NTag round type="success">
                        {t('是')}
                    </NTag>
                ) : (
                    <NTag round type="error">
                        {t('否')}
                    </NTag>
                );
            },
        },
        {
            title: t('创建时间'),
            key: 'createdTime',
            width: 170,
            align: 'center',
        },
        {
            title: t('操作'),
            key: 'index',
            align: 'center',
            width: 150,
            fixed: 'right',
            render(row) {
                return (
                    <NSpace justify="center">
                        <IconButton
                            text={t('添加下级')}
                            icon="ant-design:plus-circle-outlined"
                            type="info"
                            auth="addChild"
                            class={row.menuType === 'B' ? '!opacity-0' : ''}
                            disabled={row.menuType === 'B'}
                            onClick={() => {
                                row.modeltype = 1;
                                handleShowModal(row);
                            }}
                        />
                        <IconButton
                            text={t('编辑')}
                            icon="ant-design:edit-outlined"
                            type="primary"
                            auth="edit"
                            onClick={() => {
                                row.modeltype = 0;
                                handleShowModal(row);
                            }}
                        />
                        <IconButton
                            text={t('删除')}
                            icon="ant-design:delete-outlined"
                            type="error"
                            auth="delete"
                            onClick={() => handleMap.delete(row.id)}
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
        handleMap,
        rowKey,
        handleQuery,
        handleShowModal,
        handleReset,
        getData,
    } = useList<Request_API.menuParams, Request_API.menuResult>({
        params,
        queryMethod: getMenus,
        handleOptions: [
            {
                event: 'delete',
                asyncFunction: deleteMenu,
                text: '确定要删除数据吗',
                successText: '操作成功',
            },
        ],
    });
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('菜单名称')" label-placement="left" :show-feedback="false">
                <CustomInput v-model:value="params.name" :allow-input="noSideSpace" />
            </n-form-item>
            <!-- <n-form-item :label="$t('菜单类型')" label-placement="left" :show-feedback="false">
                <n-select class="w-180" v-model:value="params.type" :options="TYPE_OPTIONS" />
            </n-form-item> -->
            <n-form-item :label="$t('菜单状态')" label-placement="left" :show-feedback="false">
                <n-select class="w-180" v-model:value="params.isEnabled" :options="STATUS_OPTIONS" />
            </n-form-item>
            <n-button @click="handleQuery" type="primary" :loading="searchLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" />
                </template>
                {{ $t('查询') }}
            </n-button>
            <n-button @click="handleReset" type="warning" :loading="resetLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" />
                </template>
                {{ $t('重置') }}
            </n-button>
            <n-button type="info" @click="handleShowModal()" v-auth="'add'">
                <template #icon>
                    <TheIcon icon="ant-design:plus-circle-outlined" />
                </template>
                {{ $t('新增菜单') }}
            </n-button>
        </n-space>
        <CustomdataTable :loading="tableLoading" :columns="columns" children-key="subMenus" :data="dataList" :row-key="rowKey" />
        <addEditModal v-model:show="showModel" :dataList="dataList" :curItemdetail="curItemdetail" @getData="getData" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
