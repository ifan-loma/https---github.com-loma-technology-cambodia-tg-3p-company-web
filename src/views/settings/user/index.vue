<script lang="tsx" setup>
    import {
        getfindRolesForMerchantId,
        getfindUsers,
        postReset2FA,
        postTurnonoff2FA,
        postbatchReset2FA,
        postbatchturnoff2FA,
        postbatchturnon2FA,
    } from '@/api';
    import { IconButton, TheIcon } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import { NButton, NSpace, NSwitch, NTag, type DataTableColumns, type DialogReactive } from 'naive-ui';
    import { addEditModal, resetPasswordModal } from './components';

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
        pageNum: 1,
        pageSize: 20,
    });

    const checkedrowkeys = ref<Array<number>>([]);

    const showReset = ref(false);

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
        handleupdateRange,
        handleShowModal,
        handleReset,
        getData,
    } = useList<Partial<Request_API.UsersListParams>, Request_API.UsersListResult>({
        params,
        queryMethod: getfindUsers,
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

    const createColumns = ({
        handleResetPassword,
        handleStatus,
    }: {
        handleResetPassword: (rowData: Request_API.UsersListResult) => void;
        handleStatus: (rowData: Request_API.UsersListResult) => void;
    }): DataTableColumns<Request_API.UsersListResult> => {
        return [
            {
                type: 'selection',
                multiple: true,
                align: 'center',
                fixed: 'left',
            },
            {
                title: t('管理员账号'),
                key: 'userName',
                width: 150,
                align: 'center',
                fixed: 'left',
            },
            {
                title: t('角色'),
                key: 'roleName',
                width: 150,
                align: 'center',
                // render(row) {
                //     const role = roleListData.value.find(item => item.id === Number(row.roleId));
                //     return role ? role.name : '';
                // },
            },
            {
                title: t('创建人'),
                key: 'createdBy',
                width: 150,
                align: 'center',
            },

            {
                title: t('创建时间'),
                key: 'createdTime',
                align: 'center',
                width: 200,
            },
            {
                title: t('最后更新时间'),
                key: 'updatedTime',
                align: 'center',
                width: 200,
            },

            {
                title: t('状态'),
                key: 'isEnabled',
                align: 'center',
                width: 100,
                render(row) {
                    return row.isEnabled ? (
                        <NTag round type="success">
                            {t('开启')}
                        </NTag>
                    ) : (
                        <NTag round type="error">
                            {' '}
                            {t('禁用')}
                        </NTag>
                    );
                },
            },

            {
                title: t('谷歌验证码'),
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
                            }}>
                            {{ checked: () => t('开启'), unchecked: () => t('关闭') }}
                        </NSwitch>
                    );
                },
            },
            {
                title: t('备注'),
                key: 'remark',
                align: 'center',
                width: 150,
                ellipsis: {
                    tooltip: true,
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
                            {row.roleId !== '2' && (
                                <>
                                    <IconButton
                                        text={t('编辑')}
                                        icon="ant-design:edit-outlined"
                                        type="primary"
                                        onClick={() => handleShowModal(row)}
                                        auth="edit"
                                    />
                                    <IconButton
                                        text={t('修改登录密码')}
                                        icon="ant-design:setting-filled"
                                        type="error"
                                        onClick={() => handleResetPassword(row)}
                                        auth="resetPassword"
                                    />
                                </>
                            )}
                            <IconButton
                                text={t('重置谷歌验证码')}
                                icon="ant-design:google-outlined"
                                type="warning"
                                onClick={() => handleMap.reset({ params: { userId: row.id, status: Number(!row.isEnabled) } })}
                                auth="resetGooglePassword"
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
        async handleStatus(rowData) {
            rowData.loading = true;
            try {
                await postTurnonoff2FA({ params: { userId: rowData.id, status: Number(!rowData.twoFaEnabled) } });
                window.$notification?.success({ title: t('操作成功'), duration: 1000 });
                rowData.twoFaEnabled = !rowData.twoFaEnabled;
            } finally {
                rowData.loading = false;
            }
        },
    });

    const handleGoogleAuth = (type: string) => {
        if (!checkedrowkeys.value.length) {
            window.$message?.error(t('请选择要操作的数据'), { duration: 1000 });
            return;
        }
        const dialog = window.$dialog?.error({
            title: t('提示'),
            content: type === 'open' ? t('是否开启谷歌验证码?') : type === 'close' ? t('是否关闭谷歌验证码?') : t('是否重置谷歌验证码?'),
            positiveText: t('确定'),
            negativeText: t('取消'),
            onPositiveClick: async () => {
                dialog.loading = true;
                try {
                    type === 'open'
                        ? await postbatchturnon2FA({ params: checkedrowkeys.value })
                        : type === 'close'
                        ? await postbatchturnoff2FA({ params: checkedrowkeys.value })
                        : await postbatchReset2FA({ params: checkedrowkeys.value });
                    getData();
                    window.$notification?.success({ title: t('操作成功'), duration: 1000 });
                } finally {
                    dialog.loading = false;
                }
            },
        }) as DialogReactive;
    };

    const _getRoleList = async () => {
        const { datas } = await getfindRolesForMerchantId();
        roleListData.value = datas.data;
    };

    _getRoleList();
</script>

<template>
    <CommonPage>
        <n-space vertical class="mb-10">
            <n-space>
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('账号状态')">
                    <n-select class="!w-120" v-model:value="params.status" :options="accountStatus" />
                </n-form-item>
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('角色')">
                    <n-select class="w-180" v-model:value="params.roleId" :options="roleListData" label-field="roleName" value-field="id" />
                </n-form-item>
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('用户账号')">
                    <CustomInput class="!w-150" type="text" v-model:value="params.userName" />
                </n-form-item>
                <n-form-item :label="$t('创建时间')" label-placement="left" :show-feedback="false">
                    <n-date-picker
                        v-model:value="range"
                        type="daterange"
                        :start-placeholder="$t('开始日期')"
                        :end-placeholder="$t('结束日期')"
                        @update:formatted-value="handleupdateRange" />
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
                <n-button class="mr-50" type="info" @click="handleShowModal()" v-auth="'add'">
                    <template #icon>
                        <TheIcon icon="ant-design:plus-circle-outlined" />
                    </template>
                    {{ $t('新增用户') }}
                </n-button>
            </n-space>
            <n-space>
                <n-button @click="handleGoogleAuth('open')" type="primary" v-auth="'openGoogleAuth'">
                    <template #icon>
                        <TheIcon icon="ant-design:check-circle-outlined" />
                    </template>
                    {{ $t('开启谷歌验证码') }}
                </n-button>
                <n-button @click="handleGoogleAuth('close')" type="error" v-auth="'closeGoogleAuth'">
                    <template #icon>
                        <TheIcon icon="ion:ios-close-circle-outline" />
                    </template>
                    {{ $t('关闭谷歌验证码') }}
                </n-button>
                <n-button @click="handleGoogleAuth('reset')" type="warning" v-auth="'bulkSetGoogleAuth'">
                    <template #icon>
                        <TheIcon icon="ant-design:reload-outlined" />
                    </template>
                    {{ $t('重置谷歌验证码') }}
                </n-button>
            </n-space>
        </n-space>
        <CustomdataTable
            v-model:checked-row-keys="checkedrowkeys"
            :rowKey="rowKey"
            :loading="tableLoading"
            :columns="columns"
            :pagination="pagination"
            :data="dataList" />
        <addEditModal :curItemdetail="curItemdetail" :roleListData="roleListData" v-model:show="showModel" @getData="getData" />
        <resetPasswordModal :curItemdetail="curItemdetail" v-model:show="showReset" @getData="getData" />
    </CommonPage>
</template>
<style lang="scss" scoped></style>
