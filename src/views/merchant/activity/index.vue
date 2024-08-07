<script lang="tsx" setup>
    import { TheIcon } from '@/components/custom/index';
    import { DialogReactive, NButton, NSpace, NSwitch, type DataTableColumns } from 'naive-ui';
    // import { addModal } from './components';
    import { deleteEventActivity, geteventAcitivity, updateStatus } from '@/api';
    import { useList, usePermission } from '@/hooks';

    const { hasPermission } = usePermission();

    const { t } = useI18n();

    const params = ref<any>({
        activityName: '',
        pageNum: 1,
        pageSize: 20,
    });

    const { dataList, tableLoading, searchLoading, resetLoading, pagination, getData, handleQuery, handleReset } = useList<
        any,
        Request_API.listEventActivityRes
    >({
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
            title: t('状态'),
            key: 'isEnabled',
            align: 'center',
            width: 120,
            render(row: any) {
                return hasPermission('activity:status') ? (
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
            width: 150,
        },
        {
            title: t('更新人'),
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
            title: t('更新时间'),
            key: 'updatedTime',
            align: 'center',
            width: 200,
        },
        {
            title: t('备注'),
            key: 'remarks',
            align: 'center',
            width: 200,
            ellipsis: { tooltip: true },
        },
        // {
        //     title: t('操作'),
        //     key: 'index',
        //     align: 'center',
        //     width: 100,
        //     fixed: 'right',
        //     render(row) {
        //         return (
        //             <NSpace justify="center">
        //                 <IconButton
        //                     text={t('删除')}
        //                     icon="ant-design:delete-outlined"
        //                     type="error"
        //                     onClick={() => handleMap.delete(row.id)}
        //                     v-auth="'delete'"
        //                 />
        //             </NSpace>
        //         );
        //     },
        // },
    ];

    const handleStatus = (row: any) => {
        const text = row.isEnabled ? t('是否要禁用该活动') + '?' : t('是否要启用该活动') + '?';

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
                    await updateStatus({ params: { activityId: row.id, isEnabled: Boolean(!row.isEnabled) } });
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
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('活动种类')">
                <CustomInput v-model:value="params.activityName" />
            </n-form-item>
            <n-button type="success" @click="handleQuery" :loading="searchLoading" v-auth="'activity:query'">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('查询') }}
            </n-button>
            <n-button @click="handleReset" type="warning" :loading="resetLoading" v-auth="'activity:query'">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('重置') }}
            </n-button>
            <!-- <n-button type="info" @click="handleShowModal()" auth="add">
                <template #icon>
                    <TheIcon icon="ant-design:plus-circle-outlined" :size="16" />
                </template>
                {{ $t('新增') }}
            </n-button> -->
        </n-space>
        <CustomdataTable :loading="tableLoading" :pagination="pagination" :columns="columns" :data="dataList" />
        <!-- <addModal v-model:show="showModel" @getData="getData" /> -->
    </CommonPage>
</template>

<style lang="scss" scoped></style>
