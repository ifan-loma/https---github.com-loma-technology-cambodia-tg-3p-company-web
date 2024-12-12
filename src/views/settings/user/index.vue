<script lang="tsx" setup>
    import {
        getfindUsers,
        getrolesDropDownBox,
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

    defineOptions({
        name: 'user',
    });

    const { t } = useI18n();

    const accountStatus = [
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
                text: t('reset_google_verification'),
                successText: t('operation_successful'),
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
                title: t('admin_account'),
                key: 'userName',
                width: 150,
                align: 'center',
                fixed: 'left',
            },
            {
                title: t('role'),
                key: 'roleName',
                width: 150,
                align: 'center',
                // render(row) {
                //     const role = roleListData.value.find(item => item.id === Number(row.roleId));
                //     return role ? role.name : '';
                // },
            },
            {
                title: t('creator'),
                key: 'createdBy',
                width: 150,
                align: 'center',
            },

            {
                title: t('creation_time'),
                key: 'createdTime',
                align: 'center',
                width: 200,
            },
            {
                title: t('last_update'),
                key: 'updatedTime',
                align: 'center',
                width: 200,
            },

            {
                title: t('status'),
                key: 'isEnabled',
                align: 'center',
                width: 100,
                render(row) {
                    return row.isEnabled ? (
                        <NTag round type="success">
                            {t('open')}
                        </NTag>
                    ) : (
                        <NTag round type="error">
                            {' '}
                            {t('disable')}
                        </NTag>
                    );
                },
            },

            {
                title: t('google_verification'),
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
                            {{ checked: () => t('open'), unchecked: () => t('close') }}
                        </NSwitch>
                    );
                },
            },
            {
                title: t('remark'),
                key: 'remark',
                align: 'center',
                width: 150,
                ellipsis: {
                    tooltip: true,
                },
            },
            {
                title: t('operation'),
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
                                        text={t('edit')}
                                        icon="ant-design:edit-outlined"
                                        type="primary"
                                        onClick={() => handleShowModal(row)}
                                        auth="edit"
                                    />
                                    <IconButton
                                        text={t('change_login')}
                                        icon="ant-design:setting-filled"
                                        type="error"
                                        onClick={() => handleResetPassword(row)}
                                        auth="resetPassword"
                                    />
                                </>
                            )}
                            <IconButton
                                text={t('reset_google')}
                                icon="devicon:google"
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
                window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
                rowData.twoFaEnabled = !rowData.twoFaEnabled;
            } finally {
                rowData.loading = false;
            }
        },
    });

    const handleGoogleAuth = (type: string) => {
        if (!checkedrowkeys.value.length) {
            window.$message?.error(t('please_select_the_data'), { duration: 1000 });
            return;
        }
        const dialog = window.$dialog?.error({
            title: t('tip'),
            content:
                type === 'open'
                    ? t('enable_google_verification') + '?'
                    : type === 'close'
                    ? t('disable_google_verification') + '?'
                    : t('reset_google_verification') + '?',
            positiveText: t('confirm_'),
            negativeText: t('cancel'),
            onPositiveClick: async () => {
                dialog.loading = true;
                try {
                    type === 'open'
                        ? await postbatchturnon2FA({ params: checkedrowkeys.value })
                        : type === 'close'
                        ? await postbatchturnoff2FA({ params: checkedrowkeys.value })
                        : await postbatchReset2FA({ params: checkedrowkeys.value });
                    getData();
                    window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
                } finally {
                    dialog.loading = false;
                }
            },
        }) as DialogReactive;
    };

    const getRoleList = async () => {
        const { datas } = await getrolesDropDownBox({ params: { idType: 1 } });
        roleListData.value = datas ?? [];
    };

    onMounted(() => {
        getRoleList();
    });
</script>

<template>
    <CommonPage>
        <n-space vertical class="mb-10">
            <n-space>
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('account_status_')">
                    <n-select class="!w-120" v-model:value="params.status" :options="accountStatus" />
                </n-form-item>
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('role')">
                    <n-select class="w-180" v-model:value="params.roleId" :options="roleListData" label-field="roleName" value-field="roleId" />
                </n-form-item>
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('user_account')">
                    <CustomInput class="!w-150" type="text" v-model:value="params.userName" />
                </n-form-item>
                <n-form-item :label="$t('creation_time')" label-placement="left" :show-feedback="false">
                    <n-date-picker
                        v-model:value="range"
                        type="daterange"
                        :start-placeholder="$t('start_date')"
                        :end-placeholder="$t('end_date')"
                        @update:formatted-value="handleupdateRange" />
                </n-form-item>
                <n-button type="success" @click="handleQuery" :loading="searchLoading" v-auth="'query'">
                    <template #icon>
                        <TheIcon icon="ion:ios-search" :size="20" />
                    </template>
                    {{ $t('query') }}
                </n-button>
                <n-button @click="handleReset" type="warning" :loading="resetLoading" v-auth="'query'">
                    <template #icon>
                        <TheIcon icon="ant-design:reload-outlined" />
                    </template>
                    {{ $t('reset') }}
                </n-button>
                <n-button class="mr-50" type="primary" @click="handleShowModal()" v-auth="'add'">
                    <template #icon>
                        <TheIcon icon="ant-design:plus-circle-outlined" />
                    </template>
                    {{ $t('add_user') }}
                </n-button>
            </n-space>
            <n-space>
                <n-button @click="handleGoogleAuth('open')" type="primary" v-auth="'openGoogleAuth'">
                    <template #icon>
                        <TheIcon icon="ant-design:check-circle-outlined" />
                    </template>
                    {{ $t('enable_google') }}
                </n-button>
                <n-button @click="handleGoogleAuth('close')" type="error" v-auth="'closeGoogleAuth'">
                    <template #icon>
                        <TheIcon icon="ion:ios-close-circle-outline" />
                    </template>
                    {{ $t('disable_google') }}
                </n-button>
                <n-button @click="handleGoogleAuth('reset')" type="warning" v-auth="'bulkSetGoogleAuth'">
                    <template #icon>
                        <TheIcon icon="ant-design:reload-outlined" />
                    </template>
                    {{ $t('reset_google') }}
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
