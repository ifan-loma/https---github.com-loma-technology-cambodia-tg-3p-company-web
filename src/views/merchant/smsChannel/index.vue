<script lang="tsx" setup>
    import { deleteSmsChannel, getfindSmsChannelList, postupdateSmsChannelStatus } from '@/api';
    import { IconButton, TheIcon } from '@/components/custom/index';
    import { useList, useMerchantsList, usePermission } from '@/hooks';
    import { NButton, NSpace, NSwitch, type DataTableColumns } from 'naive-ui';
    import { addEditModal } from './components';

    const { t } = useI18n();

    const { hasPermission } = usePermission();

    const params = ref<any>({
        pageNum: 1,
        pageSize: 20,
        smsChannelName: '',
    });

    const {
        curItemdetail,
        showModel,
        dataList,
        tableLoading,
        searchLoading,
        resetLoading,
        handleMap,
        handleQuery,
        handleReset,
        handleShowModal,
        getData,
    } = useList<any, Request_API.smsChannelListRes>({
        params,
        queryMethod: getfindSmsChannelList,
        handleOptions: [
            {
                event: 'delete',
                asyncFunction: deleteSmsChannel,
                text: '确定要删除SMS渠道吗',
                successText: '操作成功',
            },
        ],
    });

    const { merchantList } = useMerchantsList();

    const handleStatus = async (rowData: any) => {
        rowData.loading = true;
        try {
            await postupdateSmsChannelStatus({ params: { id: rowData.id, status: Number(!rowData.status) } });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            rowData.status = !rowData.status;
        } finally {
            rowData.loading = false;
        }
    };

    const columns: DataTableColumns<Request_API.smsChannelListRes> = [
        {
            title: t('短信渠道'),
            key: 'name',
            align: 'center',
            ellipsis: { tooltip: true },
            fixed: 'left',
        },
        {
            title: t('code编码'),
            key: 'encodingCode',
            align: 'center',
        },
        {
            title: t('状态'),
            key: 'status',
            width: 140,
            align: 'center',
            render(row) {
                return hasPermission('smsChannel:status') ? (
                    <NSwitch size="small" value={row.status} loading={row.loading} onUpdateValue={() => handleStatus(row)}>
                        {{ checked: () => t('启用'), unchecked: () => t('禁用') }}
                    </NSwitch>
                ) : (
                    <NButton text color={row.status ? '#18A058' : '#d03050'}>
                        {{ default: () => (row.status ? t('开启') : t('禁用')) }}
                    </NButton>
                );
            },
        },
        {
            title: t('描述'),
            key: 'description',
            width: 200,
            align: 'center',
            ellipsis: { tooltip: true },
        },
        {
            title: t('创建人'),
            key: 'createdBy',
            align: 'center',
            width: 140,
        },
        {
            title: t('创建时间'),
            key: 'createdTime',
            align: 'center',
            width: 170,
        },
        {
            title: t('更新人'),
            key: 'updatedBy',
            align: 'center',
            width: 140,
        },
        {
            title: t('更新时间'),
            key: 'updatedTime',
            align: 'center',
            width: 170,
        },
        {
            title: t('操作'),
            key: 'index',
            align: 'center',
            fixed: 'right',
            width: 140,
            render(row) {
                return (
                    <NSpace justify="center">
                        <IconButton
                            text={t('编辑')}
                            icon="ant-design:edit-outlined"
                            type="primary"
                            onClick={() => handleShowModal(row)}
                            auth="smsChannel:edit"
                        />
                        <IconButton
                            text={t('删除')}
                            icon="ant-design:delete-outlined"
                            type="error"
                            onClick={() => handleMap.delete({ params: { id: row.id } })}
                            auth="smsChannel:delete"
                        />
                    </NSpace>
                );
            },
        },
    ];
</script>

<template>
    <CommonPage>
        <n-space class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('短信渠道')">
                <CustomInput v-model:value="params.smsChannelName" />
            </n-form-item>
            <n-button type="success" @click="handleQuery" :loading="searchLoading" v-auth="'smsChannel:query'">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" />
                </template>
                {{ $t('查询') }}
            </n-button>
            <n-button @click="handleReset" type="warning" :loading="resetLoading" v-auth="'smsChannel:query'">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" />
                </template>
                {{ $t('重置') }}
            </n-button>
            <n-button type="info" @click="handleShowModal()" v-auth="'smsChannel:add'">
                <template #icon>
                    <TheIcon icon="ant-design:plus-circle-outlined" />
                </template>
                {{ $t('新增') }}
            </n-button>
        </n-space>
        <CustomdataTable :loading="tableLoading" :columns="columns" :data="dataList" />
        <addEditModal v-model:show="showModel" :curItemdetail="curItemdetail" @getData="getData" :merchantList="merchantList" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
