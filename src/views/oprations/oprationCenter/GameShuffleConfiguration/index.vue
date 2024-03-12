<script lang="tsx" setup>
    import { type DataTableColumns, type DialogReactive, NTag, NButton, NSwitch, NSpace } from 'naive-ui';
    import { TheIcon, IconButton } from '@/components/custom/index';
    import { addEditModal } from './components';
    import { getfindUsers, deleteMenu, postTurnonoff2FA } from '@/api';
    import { useList } from '@/hooks';

    const { t } = useI18n();

    const accountStatus = [
        {
            label: t('全部'),
            value: '',
        },
        {
            label: t('正常'),
            value: 1,
        },
        {
            label: t('禁用'),
            value: 0,
        },
    ];

    const roleListData = ref<Request_API.roleResult[]>([]);

    const params = ref<Partial<Request_API.UsersListParams>>({
        status: '',
        userName: '',
        roleId: null,
        creationTimeFrom: '',
        creationTimeTo: '',
    });

    const checkedrowkeys = ref<Array<number>>([]);

    const {
        curItemdetail,
        showModel,
        range,
        dataList,
        tableLoading,
        searchLoading,
        resetLoading,
        pagination,
        handleMap,
        rowKey,
        handleQuery,
        handleShowModal,
        handleReset,
        getData,
    } = useList<Partial<Request_API.UsersListParams>, Request_API.UsersListResult>({
        params,
        queryMethod: getfindUsers,
        rangeOptions: ['creationTimeFrom', 'creationTimeTo'],
        handleOptions: [
            {
                event: 'delete',
                asyncFunction: deleteMenu,
                text: '确定要删除数据吗',
                successText: '操作成功',
            },
        ],
    });

    const columns: DataTableColumns<Request_API.GameVenue> = [
        {
            title: t('游戏名称'),
            key: 'userName',
            width: 150,
            align: 'center',
        },

        {
            title: t('游戏场馆'),
            key: 'createdBy',
            width: 150,
            align: 'center',
        },
        {
            title: t('洗码比例'),
            key: 'createdBy',
            width: 150,
            align: 'center',
        },
        {
            title: t('状态'),
            key: 'twoFaEnabled',
            align: 'center',
            width: 100,
            render(row) {
                return (
                    <NSwitch
                        value={row.twoFaEnabled}
                        loading={row.loading}
                        onUpdateValue={() => {
                            handleStatus(row);
                        }}
                    />
                );
            },
        },

        {
            title: t('操作'),
            key: 'operate',
            align: 'center',
            width: 150,
            fixed: 'right',
            render(row) {
                return (
                    <NSpace justify="center">
                        <IconButton text={t('编辑')} icon="ant-design:edit-outlined" type="primary" onClick={() => handleShowModal(row)} />
                    </NSpace>
                );
            },
        },
    ];
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space vertical class="mb-10">
            <n-space>
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('游戏场馆')">
                    <n-select class="!w-120" v-model:value="params.status" :options="accountStatus" />
                </n-form-item>
                <n-button type="success" @click="handleQuery" :loading="searchLoading">
                    <template #icon>
                        <TheIcon icon="ion:ios-search" :size="20" />
                    </template>
                    {{ $t('查询') }}
                </n-button>
                <n-button @click="handleReset" type="warning" :loading="resetLoading">
                    <template #icon>
                        <TheIcon icon="ant-design:reload-outlined" />
                    </template>
                    {{ $t('重置') }}
                </n-button>
            </n-space>
        </n-space>
        <CustomdataTable
            v-model:checked-row-keys="checkedrowkeys"
            fixedWidth
            :single-line="false"
            :rowKey="rowKey"
            :loading="tableLoading"
            :columns="columns"
            :pagination="pagination"
            :data="dataList"
            :remote="true" />
        <addEditModal :curItemdetail="curItemdetail" :roleListData="roleListData" v-model:show="showModel" @getData="getData" />
    </CommonPage>
</template>
<style lang="scss" scoped></style>
