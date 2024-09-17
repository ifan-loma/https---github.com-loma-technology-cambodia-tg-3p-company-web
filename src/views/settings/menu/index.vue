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
    //         label: t('all'),
    //         value: '',
    //     },
    //     {
    //         label: t('column'),
    //         value: 'C',
    //     },
    //     {
    //         label: t('page'),
    //         value: 'P',
    //     },
    // ];

    const STATUS_OPTIONS = [
        {
            label: t('all'),
            value: '',
        },
        {
            label: t('normal'),
            value: 1,
        },
        {
            label: t('disable'),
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
                return <div class="text-center">{t('menu_name')}</div>;
            },
            key: 'name',
            width: 240,
            fixed: 'left',
        },
        {
            title: t('icon'),
            key: 'iconurl',
            width: 50,
            align: 'center',
            render(row) {
                return row.iconurl ? <TheIcon icon={`ant-design:${row.iconurl}`} size={20}></TheIcon> : '-';
            },
        },

        {
            title: t('menu_url'),
            key: 'url',
            width: 240,
            align: 'center',
            ellipsis: {
                tooltip: true,
            },
            resizable: true,
        },
        {
            title: t('authorization_identifier'),
            key: 'authorizationId',
            width: 200,
            align: 'center',
            resizable: true,
        },
        {
            title: t('menu_type'),
            key: 'menuType',
            width: 100,
            align: 'center',
            render(row) {
                return row.menuType === 'C' ? (
                    <NButton size="small" dashed type="primary">
                        {t('column')}
                    </NButton>
                ) : row.menuType === 'P' ? (
                    <NButton size="small" dashed type="info">
                        {t('page')}
                    </NButton>
                ) : (
                    <NButton size="small" dashed type="error">
                        {t('button')}
                    </NButton>
                );
            },
        },
        {
            title: t('status'),
            key: 'isEnabled',
            width: 100,
            align: 'center',
            render(row) {
                return row.isEnabled ? (
                    <NTag round type="success">
                        {t('normal')}
                    </NTag>
                ) : (
                    <NTag round type="error">
                        {t('disable')}
                    </NTag>
                );
            },
        },
        {
            title: t('sort'),
            key: 'sort',
            width: 80,
            align: 'center',
        },
        {
            title: t('display'),
            key: 'visible',
            width: 80,
            align: 'center',
            render(row) {
                return row.visible ? (
                    <NTag round type="success">
                        {t('yes')}
                    </NTag>
                ) : (
                    <NTag round type="error">
                        {t('no')}
                    </NTag>
                );
            },
        },
        {
            title: t('creation_time'),
            key: 'createdTime',
            width: 170,
            align: 'center',
        },
        {
            title: t('operation'),
            key: 'index',
            align: 'center',
            width: 150,
            fixed: 'right',
            render(row) {
                return (
                    <NSpace justify="center">
                        <IconButton
                            text={t('add_submenu')}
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
                            text={t('edit')}
                            icon="ant-design:edit-outlined"
                            type="primary"
                            auth="edit"
                            onClick={() => {
                                row.modeltype = 0;
                                handleShowModal(row);
                            }}
                        />
                        <IconButton
                            text={t('delete')}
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
                text: t('are_you_sure_you_want') + '?',
                successText: t('operation_successful'),
            },
        ],
    });
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-10 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('menu_name')" label-placement="left" :show-feedback="false">
                <CustomInput v-model:value="params.name" :allow-input="noSideSpace" />
            </n-form-item>
            <!-- <n-form-item :label="$t('menu_type')" label-placement="left" :show-feedback="false">
                <n-select class="w-180" v-model:value="params.type" :options="TYPE_OPTIONS" />
            </n-form-item> -->
            <n-form-item :label="$t('menu_status')" label-placement="left" :show-feedback="false">
                <n-select class="w-180" v-model:value="params.isEnabled" :options="STATUS_OPTIONS" />
            </n-form-item>
            <n-button @click="handleQuery" type="primary" :loading="searchLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" />
                </template>
                {{ $t('query') }}
            </n-button>
            <n-button @click="handleReset" type="warning" :loading="resetLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" />
                </template>
                {{ $t('reset') }}
            </n-button>
            <n-button type="info" @click="handleShowModal()" v-auth="'add'">
                <template #icon>
                    <TheIcon icon="ant-design:plus-circle-outlined" />
                </template>
                {{ $t('add_new_menu') }}
            </n-button>
        </n-space>
        <CustomdataTable :loading="tableLoading" :columns="columns" children-key="subMenus" :data="dataList" :row-key="rowKey" />
        <addEditModal v-model:show="showModel" :dataList="dataList" :curItemdetail="curItemdetail" @getData="getData" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
