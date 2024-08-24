<script lang="tsx" setup>
    import { deletelackList, queryBlackList } from '@/api';
    import { TheIcon } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import { DialogReactive, NButton, NSpace, type DataTableColumns } from 'naive-ui';
    import { addEditModal } from './components';
    const { t } = useI18n();

    const params = ref({
        pageNum: 1,
        pageSize: 20,
        operator: '', //操作人
        startTime: '',
        endTime: '',
    });

    const {
        range,
        showModel,
        dataList,
        tableLoading,
        searchLoading,
        resetLoading,
        pagination,
        curItemdetail,
        handleQuery,
        handleReset,
        handleShowModal,
        handleupdateRange,
        getData,
    } = useList({
        params,
        queryMethod: queryBlackList,
        rangeOptions: ['startTime', 'endTime'],
    });

    const columns: DataTableColumns = [
        {
            title: t('IP'),
            key: 'ip',
            align: 'center',
            fixed: 'left',
        },
        {
            title: t('更新人'),
            key: 'updatedBy',
            align: 'center',
        },
        {
            title: t('更新时间'),
            key: 'updatedTime',
            align: 'center',
        },
        {
            title: t('备注'),
            key: 'remark',
            align: 'center',
            ellipsis: {
                tooltip: true,
            },
        },
        {
            title: t('操作'),
            key: 'index',
            align: 'center',
            width: 220,
            fixed: 'right',
            render(row) {
                return (
                    <NSpace justify="center">
                        <NButton type="info" size="small" onClick={() => handleShowModal(row)}>
                            {{ default: () => t('编辑'), icon: () => <TheIcon icon="ant-design:edit-outlined" /> }}
                        </NButton>
                        <NButton type="error" size="small" onClick={() => deleteHandle(row)}>
                            {{ default: () => t('删除'), icon: () => <TheIcon icon="ant-design:delete-outlined" /> }}
                        </NButton>
                    </NSpace>
                );
            },
        },
    ];

    //删除
    const deleteHandle = async (row: any) => {
        const dialog = window.$dialog?.error({
            title: t('提示'),
            content: t('该操作将删除该条数据，是否继续') + '?',
            positiveText: t('确定'),
            negativeText: t('取消'),
            onPositiveClick: async () => {
                dialog.loading = true;
                try {
                    await deletelackList(row.id);
                    getData();
                    window.$notification?.success({ title: t('操作成功'), duration: 1000 });
                } finally {
                    dialog.loading = false;
                }
            },
        }) as DialogReactive;
    };
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('操作人')" label-placement="left" :show-feedback="false">
                <CustomInput v-model:value="params.operator" />
            </n-form-item>
            <n-form-item :label="$t('时间')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="datetimerange"
                    :default-time="['00:00:00', '23:59:59']"
                    :start-placeholder="$t('开始日期')"
                    :end-placeholder="$t('结束日期')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <n-button class="mr-2" color="#149f63" @click="handleQuery" :loading="searchLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('查询') }}
            </n-button>
            <n-button @click="handleReset" color="#ef9f1d" :loading="resetLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('重置') }}
            </n-button>
            <n-button type="info" @click="handleShowModal()" v-auth="'add'">
                <template #icon>
                    <TheIcon icon="ant-design:plus-circle-outlined" :size="16" />
                </template>
                {{ $t('添加黑名单') }}
            </n-button>
        </n-space>
        <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" />
        <addEditModal v-model:show="showModel" @getData="getData" :curItemdetail="curItemdetail" />
    </CommonPage>
</template>
