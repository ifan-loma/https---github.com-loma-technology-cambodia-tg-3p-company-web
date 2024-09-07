<script lang="tsx" setup>
    import { type DataTableColumns, NButton, NSpace, NText } from 'naive-ui';
    import { TheIcon, IconButton } from '@/components/custom/index';
    import { postfindBlackListIps } from '@/api';
    import { useList, useLoading } from '@/hooks';

    const { t } = useI18n();

    const router = useRouter();

    const params = ref<Request_API.FundSearchParams>({
        pageNum: 1,
        pageSize: 20,
        startTime: '',
        endTime: '',
        orderNumber: '',
        memberAccount: '',
        lockedStatus: '',
        orderStatus: '',
        auditInstance: 1,
    });

    const ORDER_STATUS = [
        { value: '', label: t('all') },
        { value: 0, label: t('withdrawn') },
        { value: 1, label: t('first_review_rejected') },
        { value: 2, label: t('second_review_rejected') },
        { value: 3, label: t('withdrawal_rejected') },
    ];

    const { loading: firstLoading, setLoading: setFirstLoading } = useLoading();

    const { loading: secondLoading, setLoading: setSecondLoading } = useLoading();

    const { range, dataList, tableLoading, searchLoading, resetLoading, pagination, handleQuery, handleReset, handleupdateRange, getData } = useList<
        Request_API.FundSearchParams,
        Request_API.Fund
    >({
        params,
        queryMethod: postfindBlackListIps,
        rangeOptions: ['startTime', 'endTime'],
    });

    const columns: DataTableColumns<Request_API.Fund> = [
        {
            title: t('operation'),
            key: 'index',
            align: 'center',
            width: 100,
            render(row) {
                return (
                    <NSpace justify="center">
                        <IconButton
                            text={t('view')}
                            auth="details"
                            icon="ant-design:folder-view-outlined"
                            type="warning"
                            onClick={() => router.push('/fundsManagement/FundingAuditRecord/RecordOfMembersManualIncreaseAudit/' + 1)}
                        />
                    </NSpace>
                );
            },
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
            title: t('order_status'),
            key: 'orderStatus',
            align: 'center',
            width: 150,
        },
        {
            title: t('is_this'),
            key: 'isFirstWithdrawal',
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
            title: t('withdrawal_amount'),
            key: 'withdrawalFee',
            align: 'center',
            width: 150,
            render(row) {
                return row.withdrawalAmount ? row.withdrawalAmount.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,') : '-';
            },
        },
        {
            title: t('withdrawal_channel'),
            key: 'disbursementChannel',
            align: 'center',
            width: 150,
        },
        {
            title: t('application_time'),
            key: 'createdAt',
            align: 'center',
            width: 150,
        },
        {
            title: t('auditor'),
            key: 'auditedBy',
            align: 'center',
            width: 150,
            render(row) {
                return (
                    <NSpace vertical>
                        <NText>{t('first_review')}:</NText>
                        <NText>{t('second_review')}:</NText>
                    </NSpace>
                );
            },
        },
        {
            title: t('audit_time'),
            key: 'auditedTime',
            align: 'center',
            width: 150,
            render(row) {
                return (
                    <NSpace vertical>
                        <NText>{t('first_review')}:</NText>
                        <NText>{t('second_review')}:</NText>
                    </NSpace>
                );
            },
        },
        {
            title: t('review_duration'),
            key: 'timeConsumption',
            align: 'center',
            width: 150,
            render(row) {
                return (
                    <NSpace vertical>
                        <NText>{t('first_review')}:</NText>
                        <NText>{t('second_review')}:</NText>
                    </NSpace>
                );
            },
        },
        {
            title: t('remarks_'),
            key: 'remark',
            align: 'center',
            width: 150,
            render(row) {
                return (
                    <NSpace vertical>
                        <NText>{t('first_review')}:</NText>
                        <NText>{t('second_review')}:</NText>
                    </NSpace>
                );
            },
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
    <CommonPage class="cus-scroll-y wh-full p-10 flex-col">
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
            <n-form-item :label="$t('member_account_')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.memberAccount" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false">
                <n-select class="w-180" v-model:value="params.lockedStatus" :options="ORDER_STATUS" />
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
        <!-- <addEditModal v-model:show="showModel" @getData="getData" :curItemdetail="curItemdetail" /> -->
    </CommonPage>
</template>

<style lang="scss" scoped></style>
