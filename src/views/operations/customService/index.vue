<script lang="tsx" setup>
    import { getfindCustomerService, postDeleteCustomerservice, postupdateStatusCustomerservice } from '@/api';
    import { IconButton, TheIcon } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import usePermission from '@/hooks/usePermission';
    import { NAvatar, NButton, NSpace, NSwitch, type DataTableColumns } from 'naive-ui';
    import { addEditModal } from './components';

    const { hasPermission } = usePermission();

    const { t } = useI18n();

    const status = [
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

    const params = ref<Partial<Request_API.customerServiceParams>>({
        serviceLink: '',
        serviceName: '',
        serviceAccount: '',
        isEnabled: '',
        pageSize: 20,
        pageNum: 1,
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
        handleShowModal,
        handleReset,
        getData,
    } = useList<Partial<Request_API.UsersListParams>, Request_API.customerServiceRes>({
        params,
        queryMethod: getfindCustomerService,
        rangeOptions: ['creationTimeFrom', 'creationTimeTo'],
        handleOptions: [
            {
                event: 'delete',
                asyncFunction: postDeleteCustomerservice,
                text: '确定要删除数据吗',
                successText: '操作成功',
            },
        ],
    });
    const handleStatus = async (rowData: Request_API.customerServiceRes) => {
        if (!hasPermission('status')) {
            window.$notification?.warning({ title: t('您没有权限。'), duration: 1500 });
            return;
        }
        rowData.loading = true;
        try {
            await postupdateStatusCustomerservice({ params: { id: rowData.id, status: Number(!rowData.isEnabled) } });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            rowData.isEnabled = !rowData.isEnabled;
        } finally {
            rowData.loading = false;
        }
    };
    const columns: DataTableColumns<Request_API.customerServiceRes> = [
        {
            title: t('名称'),
            key: 'serviceName',
            width: 150,
            align: 'center',
            fixed: 'left',
        },

        {
            title: t('账号'),
            key: 'serviceAccount',
            width: 150,
            align: 'center',
        },
        {
            title: t('链接'),
            key: 'serviceLink',
            width: 200,
            align: 'center',
            ellipsis: {
                tooltip: true,
            },
        },
        {
            title: t('状态'),
            key: 'isEnabled',
            align: 'center',
            width: 100,
            render(row) {
                return (
                    <NSwitch
                        value={row.isEnabled}
                        loading={row.loading}
                        onUpdateValue={() => {
                            handleStatus(row);
                        }}>
                        {{ checked: () => t('开启'), unchecked: () => t('关闭') }}
                    </NSwitch>
                );
            },
        },
        {
            title: t('Logo'),
            key: 'logo',
            width: 150,
            align: 'center',
            render(row) {
                return <NAvatar src={row.logo} size={32} round></NAvatar>;
            },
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
            title: t('最近操作人'),
            key: 'updatedBy',
            align: 'center',
            width: 150,
        },

        {
            title: t('操作'),
            key: 'operate',
            align: 'center',
            width: 100,
            fixed: 'right',
            render(row) {
                return (
                    <NSpace justify="center">
                        <IconButton
                            text={t('编辑')}
                            icon="ant-design:edit-outlined"
                            type="primary"
                            onClick={() => handleShowModal(row)}
                            auth="edit"
                        />
                        <IconButton
                            text={t('删除')}
                            icon="ant-design:delete-outlined"
                            type="error"
                            auth="delete"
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
        <n-space vertical class="mb-10">
            <n-space>
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('名称')">
                    <CustomInput class="!w-150" type="text" v-model:value="params.serviceName" :placeholder="$t('请输入')" />
                </n-form-item>
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('账号')">
                    <CustomInput class="!w-150" type="text" v-model:value="params.serviceAccount" :placeholder="$t('请输入')" />
                </n-form-item>
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('状态')">
                    <n-select class="!w-120" v-model:value="params.isEnabled" :options="status" />
                </n-form-item>
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('链接')">
                    <CustomInput class="!w-150" type="text" v-model:value="params.serviceLink" :placeholder="$t('请输入')" />
                </n-form-item>
                <n-button type="success" @click="handleQuery" :loading="searchLoading" v-auth="'query'">
                    <template #icon>
                        <TheIcon icon="ion:ios-search" :size="20" />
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
                    {{ $t('新增用户') }}
                </n-button>
            </n-space>
        </n-space>
        <CustomdataTable :loading="tableLoading" :columns="columns" :data="dataList" />
        <addEditModal :curItemdetail="curItemdetail" v-model:show="showModel" @getData="getData" />
    </CommonPage>
</template>
<style lang="scss" scoped></style>
