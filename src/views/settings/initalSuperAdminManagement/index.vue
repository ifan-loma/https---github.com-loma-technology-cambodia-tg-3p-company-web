<script lang="tsx" setup>
    import { type DataTableColumns, NTag, NButton, NSpace } from 'naive-ui';
    import { TheIcon, IconButton } from '@/components/custom/index';
    import { addEditModal, resetPassword } from './components/index';
    import { getfindAdmins, postReset2FA } from '@/api';
    import { useList, useMerchantsList } from '@/hooks';

    const { t } = useI18n();

    const params = ref<Partial<Request_API.MerchantAdminListParams>>({
        page: 1,
        limit: 20,
        status: '',
        userName: '',
        merchantId: null,
        creationTimeFrom: '',
        creationTimeTo: '',
    });

    const showReset = ref(false);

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

    const checkedrowkeys = ref<Array<string | number>>([]);

    const {
        showModel,
        range,
        curItemdetail,
        dataList,
        tableLoading,
        searchLoading,
        resetLoading,
        pagination,
        handleMap,
        handleShowModal,
        rowKey,
        handleupdateRange,
        handleQuery,
        handleReset,
        getData,
    } = useList<Partial<Request_API.MerchantAdminListParams>, Request_API.MerchantAdminListResult>({
        params,
        queryMethod: getfindAdmins,
        rangeOptions: ['creationTimeFrom', 'creationTimeTo'],
        handleOptions: [
            {
                event: 'reset',
                asyncFunction: postReset2FA,
                text: '是否重置谷歌验证码',
                successText: '操作成功',
            },
        ],
    });

    const { merchantList } = useMerchantsList();

    const createColumns = ({
        handleResetPassword,
    }: {
        handleResetPassword: (rowData: Request_API.MerchantAdminListResult) => void;
    }): DataTableColumns<Request_API.MerchantAdminListResult> => {
        return [
            {
                title: t('管理员账号'),
                key: 'userName',
                width: 150,
                align: 'center',
                fixed: 'left',
            },
            {
                title: t('所属商户'),
                key: 'merchant',
                width: 150,
                align: 'center',
                render(row) {
                    return row.merchant?.merchantName || '-';
                },
            },
            {
                title: t('创建人'),
                key: 'createdBy',
                width: 150,
                align: 'center',
                render(row) {
                    return row.updatedBy ? row.updatedBy : row.createdBy;
                },
            },

            {
                title: t('创建时间'),
                key: 'createdTime',
                align: 'center',
                width: 160,
            },
            {
                title: t('最后操作人'),
                key: 'updatedBy',
                width: 150,
                align: 'center',
            },
            {
                title: t('最后更新时间'),
                key: 'updatedTime',
                align: 'center',
                width: 160,
            },
            {
                title: t('备注'),
                key: 'remark',
                width: 150,
                align: 'center',
                ellipsis: {
                    tooltip: true,
                },
            },
            {
                title: t('状态'),
                key: 'status',
                align: 'center',
                width: 100,
                render(row) {
                    return row.status ? <NTag type="success">{t('正常')}</NTag> : <NTag type="error"> {t('禁用')}</NTag>;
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
                            <IconButton
                                text={t('重置谷歌验证码')}
                                icon="ant-design:google-outlined"
                                type="warning"
                                onClick={() => handleMap.reset({ params: { userId: row.id, status: Number(!row.status) } })}
                            />
                            <IconButton
                                text={t('修改登录密码')}
                                icon="ant-design:setting-filled"
                                type="error"
                                onClick={() => handleResetPassword(row)}
                            />
                        </NSpace>
                    );
                },
            },
        ];
    };

    const columns = createColumns({
        handleResetPassword(rowData) {
            curItemdetail.value = rowData;
            showReset.value = true;
        },
    });
</script>

<template>
    <CommonPage>
        <n-space vertical class="mb-10">
            <n-space>
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('账号状态')">
                    <n-select class="w-120" v-model:value="params.status" :options="accountStatus" />
                </n-form-item>
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('管理员账号')">
                    <n-input class="!w-150" type="text" v-model:value="params.userName" />
                </n-form-item>
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('所属商户')">
                    <n-select class="w-150" v-model:value="params.merchantId" :options="merchantList" label-field="merchantName" value-field="id" />
                </n-form-item>
                <n-form-item :label="$t('创建时间')" label-placement="left" :show-feedback="false">
                    <n-date-picker v-model:value="range" type="daterange" @update:formatted-value="handleupdateRange" />
                </n-form-item>
                <n-button type="success" @click="handleQuery" :loading="searchLoading">
                    <template #icon>
                        <TheIcon icon="ion:ios-search" :size="20" />
                    </template>
                    {{ $t('查询') }}
                </n-button>
                <n-button @click="handleReset" type="warning" :loading="resetLoading">
                    <template #icon>
                        <TheIcon icon="ant-design:reload-outlined" :size="16" />
                    </template>
                    {{ $t('重置') }}
                </n-button>
                <n-button type="info" @click="handleShowModal()">
                    <template #icon>
                        <TheIcon icon="ant-design:plus-circle-outlined" :size="16" />
                    </template>
                    {{ $t('新增账户') }}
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
            :data="dataList" />
        <addEditModal :curItemdetail="curItemdetail" :merchantList="merchantList" v-model:show="showModel" @getData="getData" />
        <resetPassword :accountData="curItemdetail" v-model:show="showReset" @getData="getData" />
    </CommonPage>
</template>
<style lang="scss" scoped></style>
