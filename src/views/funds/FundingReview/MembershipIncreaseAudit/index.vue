<script lang="tsx" setup>
    import { type DataTableColumns, type DialogReactive, NButton, NSpace, NCheckbox } from 'naive-ui';
    import { TheIcon } from '@/components/custom/index';
    import { postfindBlackListIps } from '@/api';
    import { useList, useLoading } from '@/hooks';
    // import { addEditModal } from './components';
    import { useUserStore } from '@/store';

    const { t } = useI18n();

    const userStore = useUserStore();
    const router = useRouter();

    const params = ref<Request_API.FundSearchParams>({
        pageNum: 1,
        pageSize: 20,
        startTime: '',
        endTime: '',
        orderNumber: '',
        lockedStatus: '',
        auditInstance: 1,
    });

    const LOCKED_STATUS = [
        { value: '', label: t('all') },
        { value: 0, label: t('locked') },
        { value: 1, label: t('unlocked') },
    ];

    // const STATUS = [
    //     { value: '', label: t('all') },
    //     { value: 1, label: t('pending_withdrawal') },
    //     { value: 2, label: t('withdrawal_successful') },
    //     { value: 3, label: t('withdrawal_failed') },
    // ];

    const { loading: firstLoading, setLoading: setFirstLoading } = useLoading();
    const { loading: secondLoading, setLoading: setSecondLoading } = useLoading();
    const {
        range,
        // showModel,
        dataList,
        tableLoading,
        searchLoading,
        resetLoading,
        pagination,
        // curItemdetail,
        handleQuery,
        handleReset,
        // handleShowModal,
        handleupdateRange,
        getData,
    } = useList<Request_API.FundSearchParams, Request_API.Fund>({
        params,
        queryMethod: postfindBlackListIps,
        rangeOptions: ['startTime', 'endTime'],
    });

    const handleLockedStatus = (row: Request_API.Fund) => {
        // if (!hasPermission('edit')) {
        //     window.$message?.warning(t('you_do'));
        //     return;
        // }
        console.log('username', userStore.username);
        if (!row.lockedStatus) {
            const dialog = window.$dialog?.error({
                title: t('tip'),
                content: t('are_you_sure_you') + '?(' + t('once_locked,') + ')',
                positiveText: t('confirm_'),
                negativeText: t('cancel'),
                onPositiveClick: async () => {
                    dialog.loading = true;
                    try {
                        // await putMerchantupdateStatus({ params: { merchantId: row.id, status: Boolean(!row.status) } });
                        getData();
                        window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
                    } finally {
                        dialog.loading = false;
                        // row.loading = false;
                    }
                },
            }) as DialogReactive;
        } else {
            const dialog = window.$dialog?.success({
                title: t('tip'),
                content: t('are_you_sure_you_want_to_unlock') + '?(' + t('once_unlocked,') + ')',
                positiveText: t('confirm_'),
                negativeText: t('cancel'),
                onPositiveClick: async () => {
                    dialog.loading = true;
                    try {
                        // await putMerchantupdateStatus({ params: { merchantId: row.id, status: Boolean(!row.status) } });
                        getData();
                        window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
                    } finally {
                        dialog.loading = false;
                        // row.loading = false;
                    }
                },
            }) as DialogReactive;
        }
    };

    const columns: DataTableColumns<Request_API.Fund> = [
        {
            title: t('lock_order'),
            key: 'lockedStatus',
            align: 'center',
            width: 50,
            render(row) {
                return (
                    <NSpace justify="center">
                        <NCheckbox checked={!!row.lockedStatus} onUpdateChecked={() => handleLockedStatus(row)} />
                    </NSpace>
                );
            },
        },
        {
            title: t('operation'),
            key: 'index',
            align: 'center',
            width: 150,
            render(row) {
                return (
                    <NSpace justify="center">
                        <NButton
                            size="small"
                            strong
                            secondary
                            type={row.lockedStatus ? (row.lockedBy === userStore.username ? 'info' : 'default') : 'success'}
                            icon="ant-design:edit-outlined"
                            onClick={() => router.push('/fundsManagement/FundingReview/MembershipIncreaseAudit/' + 1)}>
                            {row.lockedStatus
                                ? row.lockedBy === userStore.username
                                    ? t('first_review_audit')
                                    : t('order_locked')
                                : t('first_review_audit')}
                        </NButton>
                    </NSpace>
                );
            },
        },
        {
            title: t('reviewer'),
            key: 'auditedBy',
            align: 'center',
            width: 150,
        },
        {
            title: t('order_number'),
            key: 'orderNumber',
            align: 'center',
            width: 150,
        },
        {
            title: t('member_account_'),
            key: 'account',
            align: 'center',
            width: 150,
        },
        {
            title: t('member_name'),
            key: 'name',
            align: 'center',
            width: 150,
        },
        {
            title: t('withdrawal_amount'),
            key: 'withdrawalAmount',
            align: 'center',
            width: 150,
            render(row) {
                return row.withdrawalAmount ? row.withdrawalAmount.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,') : '-';
            },
        },
        {
            title: t('application_time'),
            key: 'createdAt',
            align: 'center',
            width: 150,
        },
        {
            title: t('review_status'),
            key: 'status',
            align: 'center',
            width: 150,
        },
    ];

    const getDataList = async (auditInstance: number) => {
        try {
            switch (auditInstance) {
                case 1:
                    params.value.auditInstance = 1;
                    setFirstLoading(false);
                    break;
                case 2:
                    params.value.auditInstance = 2;
                    setSecondLoading(false);
                    break;
            }
            await getData();
        } finally {
            switch (auditInstance) {
                case 1:
                    setFirstLoading(false);
                    break;
                case 2:
                    setSecondLoading(false);
                    break;
            }
        }
    };
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('application_time')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="daterange"
                    :start-placeholder="$t('start_date')"
                    :end-placeholder="$t('end_date')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <n-form-item :label="$t('order_number')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.orderNumber" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false">
                <n-select class="w-180" v-model:value="params.lockedStatus" :options="LOCKED_STATUS" />
            </n-form-item>
            <n-form-item :label="$t('reviewer')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.auditedBy" />
            </n-form-item>
            <n-button class="mr-2" type="primary" @click="handleQuery" :loading="searchLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('query') }}
            </n-button>
            <n-button @click="handleReset" type="warning" :loading="resetLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('reset') }}
            </n-button>
        </n-space>
        <n-space class="mb-10">
            <n-space>
                <n-button type="info" :secondary="params.auditInstance !== 1" @click="getDataList(1)" :loading="firstLoading">
                    <!-- <template #icon>
                        <TheIcon icon="ant-design:appstore-outlined" :size="16" />
                    </template> -->
                    {{ $t('first_audit') }}
                </n-button>
                <n-button type="info" :secondary="params.auditInstance !== 2" @click="getDataList(2)" :loading="secondLoading">
                    <!-- <template #icon>
                        <TheIcon icon="ant-design:clock-circle-outlined" :size="16" />
                    </template> -->
                    {{ $t('second_audit') }}
                </n-button>
            </n-space>
        </n-space>
        <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
