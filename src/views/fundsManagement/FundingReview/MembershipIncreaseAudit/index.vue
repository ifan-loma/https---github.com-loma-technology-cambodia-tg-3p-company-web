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
        { value: '', label: t('全部') },
        { value: 0, label: t('已锁') },
        { value: 1, label: t('未锁') },
    ];

    // const STATUS = [
    //     { value: '', label: t('全部') },
    //     { value: 1, label: t('待出款') },
    //     { value: 2, label: t('出款成功') },
    //     { value: 3, label: t('出款失败') },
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
        //     window.$message?.warning(t('您没有权限'));
        //     return;
        // }
        console.log('username', userStore.username);
        if (!row.lockedStatus) {
            const dialog = window.$dialog?.error({
                title: t('提示'),
                content: t('您确定要锁定该订单吗') + '?(' + t('锁定后，他人不能进行操作') + ')',
                positiveText: t('确定'),
                negativeText: t('取消'),
                onPositiveClick: async () => {
                    dialog.loading = true;
                    try {
                        // await putMerchantupdateStatus({ params: { merchantId: row.id, status: Boolean(!row.status) } });
                        getData();
                        window.$notification?.success({ title: t('操作成功'), duration: 1000 });
                    } finally {
                        dialog.loading = false;
                        // row.loading = false;
                    }
                },
            }) as DialogReactive;
        } else {
            const dialog = window.$dialog?.success({
                title: t('提示'),
                content: t('确定要解锁该订单吗') + '?(' + t('解锁后，他人可操作该订单') + ')',
                positiveText: t('确定'),
                negativeText: t('取消'),
                onPositiveClick: async () => {
                    dialog.loading = true;
                    try {
                        // await putMerchantupdateStatus({ params: { merchantId: row.id, status: Boolean(!row.status) } });
                        getData();
                        window.$notification?.success({ title: t('操作成功'), duration: 1000 });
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
            title: t('锁单'),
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
            title: t('操作'),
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
                            {row.lockedStatus ? (row.lockedBy === userStore.username ? t('一审审核') : t('他人已锁单')) : t('一审审核')}
                        </NButton>
                    </NSpace>
                );
            },
        },
        {
            title: t('审核员'),
            key: 'auditedBy',
            align: 'center',
            width: 150,
        },
        {
            title: t('订单号'),
            key: 'orderNumber',
            align: 'center',
            width: 150,
        },
        {
            title: t('会员账号'),
            key: 'account',
            align: 'center',
            width: 150,
        },
        {
            title: t('会员姓名'),
            key: 'name',
            align: 'center',
            width: 150,
        },
        {
            title: t('提款金额'),
            key: 'withdrawalAmount',
            align: 'center',
            width: 150,
            render(row) {
                return row.withdrawalAmount ? row.withdrawalAmount.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,') : '-';
            },
        },
        {
            title: t('申请时间'),
            key: 'createdAt',
            align: 'center',
            width: 150,
        },
        {
            title: t('审核状态'),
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
            <n-form-item :label="$t('申请时间')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="daterange"
                    :start-placeholder="$t('开始日期')"
                    :end-placeholder="$t('结束日期')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <n-form-item :label="$t('订单号')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.orderNumber" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false">
                <n-select class="w-180" v-model:value="params.lockedStatus" :options="LOCKED_STATUS" />
            </n-form-item>
            <n-form-item :label="$t('审核员')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.auditedBy" />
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
        </n-space>
        <n-space class="mb-10">
            <n-space>
                <n-button type="info" :secondary="params.auditInstance !== 1" @click="getDataList(1)" :loading="firstLoading">
                    <!-- <template #icon>
                        <TheIcon icon="ant-design:appstore-outlined" :size="16" />
                    </template> -->
                    {{ $t('第一审') }}
                </n-button>
                <n-button type="info" :secondary="params.auditInstance !== 2" @click="getDataList(2)" :loading="secondLoading">
                    <!-- <template #icon>
                        <TheIcon icon="ant-design:clock-circle-outlined" :size="16" />
                    </template> -->
                    {{ $t('第二审') }}
                </n-button>
            </n-space>
        </n-space>
        <CustomdataTable
            fixedWidth
            :pagination="pagination"
            :single-line="false"
            :loading="tableLoading"
            :columns="columns"
            :data="dataList"
            :remote="true" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
