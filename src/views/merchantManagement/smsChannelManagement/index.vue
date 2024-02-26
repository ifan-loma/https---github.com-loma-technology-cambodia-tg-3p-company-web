<script lang="tsx" setup>
    import { type DataTableColumns, NButton, NSpace, NSwitch } from 'naive-ui';
    import { TheIcon, IconButton } from '@/components/custom/index';
    import { addEditModal } from './components';
    import { useList, useMerchantsList } from '@/hooks';
    import { getfindSmsChannelList, deleteSmsChannel, postupdateSmsChannelStatus } from '@/api';

    const { t } = useI18n();

    const params = ref<Request_API.smsChannelManagementParams>({
        smsChannelName: '',
        pageNum: 1,
        pageSize: 20,
    });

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

    const handleStatus = async rowData => {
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
            width: 150,
            ellipsis: { tooltip: true },
            fixed: 'left',
        },
        {
            title: t('code编码'),
            key: 'encodingCode',
            width: 150,
            align: 'center',
        },
        {
            title: t('描述'),
            key: 'description',
            width: 200,
            align: 'center',
            ellipsis: { tooltip: true },
        },
        {
            title: t('状态'),
            key: 'status',
            width: 100,
            align: 'center',
            render(row) {
                return (
                    <NSwitch
                        value={row.status}
                        loading={row.loading}
                        onUpdateValue={() => {
                            handleStatus(row);
                        }}
                    />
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
            title: t('最后操作时间'),
            key: 'updatedTime',
            align: 'center',
            width: 200,
        },
        {
            title: t('操作'),
            key: 'index',
            align: 'center',
            fixed: 'right',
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
        <n-space class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('短信渠道')">
                <n-input :placeholder="$t('请输入')" v-model:value="params.smsChannelName" />
            </n-form-item>
            <n-button class="mr-2" type="primary" @click="handleQuery" :loading="searchLoading">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" />
                </template>
                {{ $t('查询') }}
            </n-button>
            <n-button @click="handleReset" type="warning" :loading="resetLoading">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" />
                </template>
                {{ $t('重置') }}
            </n-button>
            <n-button type="info" @click="handleShowModal()">
                <template #icon>
                    <TheIcon icon="ant-design:plus-circle-outlined" />
                </template>
                {{ $t('新增') }}
            </n-button>
        </n-space>
        <CustomdataTable
            fixedWidth
            :pagination="pagination"
            max-height="590"
            :single-line="false"
            :loading="tableLoading"
            :columns="columns"
            :data="dataList" />
        <addEditModal v-model:show="showModel" :curItemdetail="curItemdetail" @getData="getData" :merchantList="merchantList" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
