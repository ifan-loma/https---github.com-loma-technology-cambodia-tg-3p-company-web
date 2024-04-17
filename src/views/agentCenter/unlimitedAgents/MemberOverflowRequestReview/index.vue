<script lang="tsx" setup>
    import { queryAgentOverflowGetAll, updateAgentOverflowLocked } from '@/api';
    import { TheIcon } from '@/components/custom';
    import { useClipboard, useList } from '@/hooks';
    import { useUserStore } from '@/store';
    import { DialogReactive, NButton, NCheckbox, NGradientText, NSpace, type DataTableColumns } from 'naive-ui';
    import { DetailsModel } from './component';
    import usePermission from '@/hooks/usePermission';

    const { hasPermission } = usePermission();

    const { t } = useI18n();
    const { copy } = useClipboard();
    const userStore = useUserStore();

    //const applyTime = ref([getToday().startDate, getToday().startDate]);
    const applyTime = ref(null);
    const firstTrialCompletionTime: any = ref(null);
    const agentId = ref(0);
    const detailsModelShow = ref(false);
    const auditStatus = ref('');

    const params = ref<Request_API.GetAllAgentOverflowListingParams>({
        pageNum: 1,
        pageSize: 20,
        applicationTimeFrom: '', //申请开始时间
        applicationTimeTo: '', //申请结束时间
        firstTrialCompletionTimeFrom: '', //一审完成开始时间
        firstTrialCompletionTimeTo: '', //一审完成结束时间
        agentId: '', //代理账号
        orderNumber: '', //审核单号
        auditLevel: '', //审核操作
        overflowStatus: '', //审核状态
        applicant: '', //申请人
        firstInstancePeople: '', //一审人
        isLocked: '', //锁单状态
        overFlowAccount: '', //溢出账号
    });

    const { tableLoading, searchLoading, resetLoading, pagination, handleQuery, handleReset, dataList, getData } = useList<
        Request_API.GetAllAgentOverflowListingParams,
        Request_API.GetAllAgentOverflowListingRes
    >({
        params,
        queryMethod: queryAgentOverflowGetAll,
    });

    const handleLockedStatus = (row: Request_API.GetAllAgentOverflowListingRes) => {
        if (!hasPermission('status')) {
            window.$notification?.warning({ title: t('您没有权限。'), duration: 1500 });
            return;
        }
        if (row.isLocked.toString() === '0') {
            const dialog = window.$dialog?.error({
                title: t('提示'),
                content: t('您确定要锁定该订单吗') + '?(' + t('锁定后，他人不能进行操作') + ')',
                positiveText: t('确定'),
                negativeText: t('取消'),
                maskClosable: false,
                onPositiveClick: async () => {
                    dialog.loading = true;
                    try {
                        await updateAgentOverflowLocked({
                            params: {
                                id: Number(row.id),
                                isLocked: 1,
                                remark: '',
                            },
                        });
                        getData();
                        window.$notification?.success({ title: t('操作成功'), duration: 1000 });
                    } finally {
                        dialog.loading = false;
                    }
                },
            }) as DialogReactive;
        } else {
            const dialog = window.$dialog?.success({
                title: t('提示'),
                content: t('确定要解锁该订单吗') + '?(' + t('解锁后，他人可操作该订单') + ')',
                positiveText: t('确定'),
                negativeText: t('取消'),
                maskClosable: false,
                onPositiveClick: async () => {
                    dialog.loading = true;
                    try {
                        await updateAgentOverflowLocked({
                            params: {
                                id: Number(row.id),
                                isLocked: 0,
                                remark: '',
                            },
                        });
                        getData();
                        window.$notification?.success({ title: t('操作成功'), duration: 1000 });
                    } finally {
                        dialog.loading = false;
                    }
                },
            }) as DialogReactive;
        }
    };

    const OVERFLOWSTATUS = reactive({
        '1': t('待审核'),
        '2': t('审核通过'),
        '3': t('审核拒绝'),
    });
    const OVERFLOWSTATUSTYPE = reactive({
        '1': 'info',
        '2': 'success',
        '3': 'error',
    });

    const createColumns = (): DataTableColumns<Request_API.GetAllAgentOverflowListingRes> => {
        return [
            {
                title: t('锁单'),
                key: 'isLocked',
                align: 'center',
                width: 60,
                fixed: 'left',
                render(row: any) {
                    return (
                        <NSpace justify="center">
                            {row.overflowStatus === 1 ? (
                                <NCheckbox
                                    checked={!!row.isLocked}
                                    disabled={row.lockStatus ? (row.lockBy === userStore.username ? false : true) : false}
                                    onUpdateChecked={() => handleLockedStatus(row)}
                                />
                            ) : null}
                        </NSpace>
                    );
                },
            },
            {
                title: t('操作'),
                key: 'operate',
                align: 'center',
                fixed: 'left',
                minWidth: 120,
                render(row: any) {
                    return (
                        <NSpace justify="center">
                            {row.overflowStatus === 1 ? (
                                <NButton
                                    text
                                    type={row.isLocked ? (row.lockedBy === userStore.username ? 'primary' : 'default') : 'primary'}
                                    onClick={() => {
                                        detailsModelShow.value = true;
                                        agentId.value = row.agentId;
                                        auditStatus.value = row.isLocked ? (row.lockedBy === userStore.username ? 'audit' : 'details') : 'details';
                                    }}
                                    v-auth={'audit'}>
                                    {{
                                        default: () =>
                                            row.isLocked ? (row.lockedBy === userStore.username ? t('审核') : t('他人锁单')) : t('查看详情'),
                                        icon: () =>
                                            row.isLocked ? (
                                                row.lockedBy === userStore.username ? (
                                                    <TheIcon icon="ant-design:audit-outlined" />
                                                ) : (
                                                    <TheIcon icon="ant-design:lock-outlined" />
                                                )
                                            ) : (
                                                <TheIcon icon="ant-design:container-outlined" />
                                            ),
                                    }}
                                </NButton>
                            ) : (
                                <NButton
                                    text
                                    type="primary"
                                    onClick={() => {
                                        detailsModelShow.value = true;
                                        agentId.value = row.agentId;
                                        auditStatus.value = 'details';
                                    }}>
                                    {{
                                        default: () => t('查看详情'),
                                        icon: () => <TheIcon icon="ant-design:container-outlined" v-auth={'detail'} />,
                                    }}
                                </NButton>
                            )}
                        </NSpace>
                    );
                },
            },
            {
                title: t('审核单号'),
                key: 'orderNumber',
                align: 'center',
                minWidth: 170,
                ellipsis: {
                    tooltip: true,
                },
            },
            {
                title: t('申请代理'),
                key: 'agentName',
                align: 'center',
                minWidth: 170,
                render(rowData: any) {
                    return (
                        <div class="flex">
                            <div class="flex-1 f-c-c">{rowData.requestedAgent.agentAccName}</div>
                            <NButton quaternary circle type="info" onClick={() => copy(rowData.requestedAgent.agentAccName)}>
                                {{
                                    icon: () => <TheIcon icon="ant-design:copy-outlined" size={20}></TheIcon>,
                                }}
                            </NButton>
                        </div>
                    );
                },
            },
            {
                title: t('溢出账号'),
                key: 'overflowAgentName',
                align: 'center',
                minWidth: 170,
                render(rowData: any) {
                    return (
                        <div class="flex">
                            <div class="flex-1 f-c-c">{rowData.overflowAgent.agentAccName}</div>
                            <NButton quaternary circle type="info" onClick={() => copy(rowData.overflowAgent.agentAccName)}>
                                {{
                                    icon: () => <TheIcon icon="ant-design:copy-outlined" size={20}></TheIcon>,
                                }}
                            </NButton>
                        </div>
                    );
                },
            },
            {
                title: t('申请信息'),
                key: 'requestRemark',
                align: 'center',
                width: 200,
                ellipsis: {
                    tooltip: true,
                },
            },
            {
                title: t('审核状态'),
                key: 'overflowStatus',
                align: 'center',
                minWidth: 120,
                render(row: any) {
                    return (
                        <NSpace vertical justify="center">
                            <NGradientText text type={OVERFLOWSTATUSTYPE[row.overflowStatus]}>
                                {OVERFLOWSTATUS[row.overflowStatus]}
                            </NGradientText>
                        </NSpace>
                    );
                },
            },

            {
                title: t('审核人'),
                key: 'updatedBy',
                align: 'center',
                width: 120,
            },
            {
                title: t('申请时间'),
                key: 'applicationTime',
                align: 'center',
                sortOrder: false,
                sorter: 'default',
                width: 180,
            },
            {
                title: t('审核时间'),
                key: 'firstTrialCompletionTime',
                align: 'center',
                width: 180,
            },
        ];
    };

    const columns = createColumns();

    //重置搜索表单数据
    const resetFormData = () => {
        firstTrialCompletionTime.value = null;
        applyTime.value = null;
        //applyTime.value = [getToday().startDate, getToday().endDate];
        handleReset();
    };

    //审核操作
    const REVIEWOPERATION = ref([
        {
            label: t('全部'),
            value: '',
        },
        {
            label: t('审核'), //review
            value: '0',
        },
        {
            label: t('查看详情'), //check the details
            value: '1',
        },
        {
            label: t('他人锁单'), //locked by others
            value: '2',
        },
    ]);

    //审核状态
    const REVIEWSTATUS = ref([
        {
            label: t('全部'),
            value: '',
        },
        {
            label: t('待审核'),
            value: '1',
        },
        {
            label: t('审核通过'),
            value: '2',
        },
        {
            label: t('审核拒绝'),
            value: '3',
        },
    ]);

    //锁单状态
    const LOCKSTATE = ref([
        {
            label: t('全部'),
            value: '',
        },
        {
            label: t('未锁单'),
            value: '0',
        },
        {
            label: t('已锁单'),
            value: '1',
        },
    ]);

    const handleupdateApplicationTime = (v: string[]) => {
        params.value.applicationTimeFrom = v !== null ? v[0] : '';
        params.value.applicationTimeTo = v !== null ? v[1] : '';
    };

    const handleupdateFirstTrialCompletionTime = (v: string[]) => {
        params.value.firstTrialCompletionTimeFrom = v !== null ? v[0] : '';
        params.value.firstTrialCompletionTimeTo = v !== null ? v[1] : '';
    };

    const closeDrawer = () => {
        detailsModelShow.value = false;
    };
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10" id="drawerTarget2">
            <n-form-item :label="$t('代理账号')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.agentId" :placeholder="$t('代理账号')" />
            </n-form-item>
            <n-form-item :label="$t('审核单号')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.orderNumber" :placeholder="$t('审核单号')" clearable />
            </n-form-item>
            <n-form-item :label="$t('申请人')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.applicant" :placeholder="$t('申请人')" clearable />
            </n-form-item>
            <n-form-item :label="$t('溢出账号')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.overFlowAccount" :placeholder="$t('溢出账号')" clearable />
            </n-form-item>
            <n-form-item :label="$t('审核人')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.firstInstancePeople" :placeholder="$t('审核人')" clearable />
            </n-form-item>
            <n-form-item :label="$t('审核操作')" label-placement="left" :show-feedback="false">
                <n-select v-model:value="params.auditLevel" :options="REVIEWOPERATION" clearable class="min-w-180" />
            </n-form-item>
            <n-form-item :label="$t('审核状态')" label-placement="left" :show-feedback="false">
                <n-select v-model:value="params.overflowStatus" :options="REVIEWSTATUS" class="min-w-180" clearable />
            </n-form-item>
            <n-form-item :label="$t('锁单状态')" label-placement="left" :show-feedback="false">
                <n-select v-model:value="params.isLocked" :options="LOCKSTATE" class="w-180" />
            </n-form-item>

            <n-form-item :label="$t('申请时间')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:formatted-value="applyTime"
                    type="datetimerange"
                    :start-placeholder="$t('开始时间')"
                    :end-placeholder="$t('结束时间')"
                    value-format="yyyy-MM-dd HH:mm:ss"
                    :default-time="['00:00:00', '23:59:59']"
                    clearable
                    @update:formatted-value="handleupdateApplicationTime" />
            </n-form-item>
            <n-form-item :label="$t('审核时间')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:formatted-value="firstTrialCompletionTime"
                    type="datetimerange"
                    :default-time="['00:00:00', '23:59:59']"
                    value-format="yyyy-MM-dd HH:mm:ss"
                    :start-placeholder="$t('开始时间')"
                    :end-placeholder="$t('结束时间')"
                    clearable
                    @update:formatted-value="handleupdateFirstTrialCompletionTime" />
            </n-form-item>
            <n-button type="primary" @click="handleQuery" :loading="searchLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('查询') }}
            </n-button>
            <n-button @click="resetFormData" type="warning" :loading="resetLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('重置') }}
            </n-button>
        </n-space>
        <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" />
        <DetailsModel :detailsModelShow="detailsModelShow" :agentId="agentId" @closeDrawer="closeDrawer" :auditStatus="auditStatus" />
    </CommonPage>
</template>
