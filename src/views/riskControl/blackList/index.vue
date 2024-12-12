<script lang="tsx" setup>
    import { deletelackList, queryBlackList } from '@/api';
    import { TheIcon } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import { DialogReactive, NButton, NSpace, type DataTableColumns } from 'naive-ui';
    import { addEditModal } from './components';
    const { t } = useI18n();

    defineOptions({
        name: 'blackList',
    });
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
            title: t('ip'),
            key: 'ip',
            align: 'center',
            fixed: 'left',
        },
        {
            title: t('updater'),
            key: 'updatedBy',
            align: 'center',
        },
        {
            title: t('update_time'),
            key: 'updatedTime',
            align: 'center',
        },
        {
            title: t('remark'),
            key: 'remark',
            align: 'center',
            ellipsis: {
                tooltip: true,
            },
        },
        {
            title: t('operation'),
            key: 'index',
            align: 'center',
            width: 220,
            fixed: 'right',
            render(row) {
                return (
                    <NSpace justify="center">
                        <NButton text type="primary" size="small" onClick={() => handleShowModal(row)}>
                            {{ default: () => t('edit'), icon: () => <TheIcon icon="ep:edit" /> }}
                        </NButton>
                        <NButton text type="error" size="small" onClick={() => deleteHandle(row)}>
                            {{ default: () => t('delete'), icon: () => <TheIcon icon="ep:delete" /> }}
                        </NButton>
                    </NSpace>
                );
            },
        },
    ];

    //删除
    const deleteHandle = async (row: any) => {
        const dialog = window.$dialog?.error({
            title: t('tip'),
            content: t('this_operation') + '?',
            positiveText: t('confirm_'),
            negativeText: t('cancel'),
            onPositiveClick: async () => {
                dialog.loading = true;
                try {
                    await deletelackList(row.id);
                    getData();
                    window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
                } finally {
                    dialog.loading = false;
                }
            },
        }) as DialogReactive;
    };
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-10 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('operator')" label-placement="left" :show-feedback="false">
                <CustomInput v-model:value="params.operator" />
            </n-form-item>
            <n-form-item :label="$t('time')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="datetimerange"
                    :default-time="['00:00:00', '23:59:59']"
                    :start-placeholder="$t('start_date')"
                    :end-placeholder="$t('end_date')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <n-button class="mr-2" type="success" @click="handleQuery" :loading="searchLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('query') }}
            </n-button>
            <n-button @click="handleReset" color="#ef9f1d" :loading="resetLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('reset') }}
            </n-button>
            <n-button type="primary" @click="handleShowModal()" v-auth="'add'">
                <template #icon>
                    <TheIcon icon="ant-design:plus-circle-outlined" :size="16" />
                </template>
                {{ $t('add_to_blacklist') }}
            </n-button>
        </n-space>
        <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" />
        <addEditModal v-model:show="showModel" @getData="getData" :curItemdetail="curItemdetail" />
    </CommonPage>
</template>
