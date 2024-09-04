<script lang="tsx" setup>
    import { findAllFinanciaOfflineDisbursement } from '@/api';
    import { IconButton, TheIcon } from '@/components/custom/index';
    import { useList, useLoading } from '@/hooks';
    import { NButton, NSpace, type DataTableColumns } from 'naive-ui';
    import { addEditModal } from './components';

    const { t } = useI18n();

    const router = useRouter();

    const params = ref<Request_API.DisbursementSearchParams>({
        pageNum: 1,
        pageSize: 20,
        createStartDate: '',
        createEndDate: '',
        accountType: 1,
        userAccount: '',
        orderId: null,
        status: '',
    });

    const FILTER_TYPE = [
        { value: 1, label: t('bank_cash') },
        { value: 2, label: t('virtual_currency') },
        { value: 3, label: 'huione' },
        { value: 4, label: 'deposit' },
    ];

    // const FILTER_TIME_TYPE = [
    //     { value: 1, label: t('order_creation_time') },
    //     { value: 2, label: t('withdrawal_time') },
    // ];

    // const STATUS = [
    //     { value: '', label: t('all') },
    //     { value: 1, label: t('pending_withdrawal') },
    //     { value: 2, label: t('withdrawal_successful') },
    //     { value: 3, label: t('withdrawal_failed') },
    // ];

    const { loading: allLoading, setLoading: setAllLoading } = useLoading();
    const { loading: pendingLoading, setLoading: setPendingLoading } = useLoading();
    const { loading: successLoading, setLoading: setSuccessLoading } = useLoading();
    const { loading: failLoading, setLoading: setFailLoading } = useLoading();

    const {
        range,
        showModel,
        dataList,
        tableLoading,
        searchLoading,
        resetLoading,
        pagination,
        curItemdetail,
        handleQuery,
        handleReset,
        handleShowModal,
        handleupdateRange,
        getData,
    } = useList<Request_API.DisbursementSearchParams, Request_API.Disbursement>({
        params,
        queryMethod: findAllFinanciaOfflineDisbursement,
        rangeOptions: ['createStartDate', 'createEndDate'],
    });

    const columns: DataTableColumns<Request_API.Disbursement> = [
        {
            title: t('order_number'),
            key: 'orderNumber',
            align: 'center',
            width: 150,
        },
        {
            title: t('member_account'),
            key: 'account',
            align: 'center',
            width: 150,
            fixed: 'left',
        },
        {
            title: t('bank_card_number'),
            key: 'cardNumber',
            align: 'center',
            width: 150,
        },
        {
            title: t('account_holder'),
            key: 'accountName',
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
            title: t('transaction_fee'),
            key: 'commission',
            align: 'center',
            width: 150,
            render(row) {
                return row.commission ? row.commission.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,') : '-';
            },
        },
        {
            title: t('actual_amount'),
            key: 'actualAmount',
            align: 'center',
            width: 150,
            render(row) {
                return row.actualAmount ? row.actualAmount.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,') : '-';
            },
        },

        {
            title: t('order_creation_time'),
            key: 'orderCreated',
            align: 'center',
            width: 150,
        },
        {
            title: t('status'),
            key: 'status',
            align: 'center',
            width: 150,
        },
        {
            title: t('last_update'),
            key: 'updatedBy',
            align: 'center',
            width: 150,
        },
        {
            title: t('last_operator_'),
            key: 'operatedBy',
            align: 'center',
            width: 150,
        },
        {
            title: t('withdrawal_note'),
            key: 'remark',
            align: 'center',
            width: 400,
            ellipsis: {
                tooltip: true,
            },
        },
        {
            title: t('operation'),
            key: 'index',
            align: 'center',
            width: 150,
            fixed: 'right',
            render(row) {
                return (
                    <NSpace justify="center">
                        <IconButton
                            text={t('view')}
                            auth="details"
                            icon="ant-design:folder-view-outlined"
                            type="warning"
                            onClick={() => router.push('./FinancialDisbursementRecords')}
                        />
                        <IconButton
                            text={t('review')}
                            icon="ant-design:edit-outlined"
                            type="primary"
                            onClick={() => handleShowModal(row)}
                            auth="edit"
                        />
                    </NSpace>
                );
            },
        },
    ];

    const getDataList = async (status: number | string) => {
        try {
            switch (status) {
                case '':
                    params.value.status = '';
                    setAllLoading(false);
                    break;
                case 1:
                    params.value.status = 1;
                    setPendingLoading(false);
                    break;
                case 2:
                    params.value.status = 2;
                    setSuccessLoading(false);
                    break;
                case 3:
                    params.value.status = 3;
                    setFailLoading(false);
                    break;
            }
            await getData();
        } finally {
            switch (status) {
                case '':
                    setAllLoading(false);
                    break;
                case 1:
                    setPendingLoading(false);
                    break;
                case 2:
                    setSuccessLoading(false);
                    break;
                case 3:
                    setFailLoading(false);
                    break;
            }
        }
    };
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false">
                <n-select class="w-180" v-model:value="params.accountType" :options="FILTER_TYPE" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false">
                <CustomInput v-model:value="params.userAccount" />
            </n-form-item>
            <n-form-item :label="$t('order_number')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.orderId" :placeholder="$t('please_enter')" />
            </n-form-item>
            <!-- <n-form-item label-placement="left" :show-feedback="false">
                <n-select class="w-180" v-model:value="params.searchTimeType" :options="FILTER_TIME_TYPE" />
            </n-form-item> -->
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('order_creation')">
                <n-date-picker
                    v-model:value="range"
                    type="daterange"
                    :start-placeholder="$t('start_date')"
                    :end-placeholder="$t('end_date')"
                    @update:formatted-value="handleupdateRange" />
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
            <n-form-item :label="$t('status')" label-placement="left" :show-feedback="false">
                <n-space>
                    <n-button type="info" :secondary="params.status !== ''" @click="getDataList('')" :loading="allLoading">
                        <template #icon>
                            <TheIcon icon="ant-design:appstore-outlined" :size="16" />
                        </template>
                        {{ $t('all') }}
                    </n-button>
                    <n-button type="info" :secondary="params.status !== 1" @click="getDataList(1)" :loading="pendingLoading">
                        <template #icon>
                            <TheIcon icon="ant-design:clock-circle-outlined" :size="16" />
                        </template>
                        {{ $t('pending_withdrawal') }}
                    </n-button>
                    <n-button type="info" :secondary="params.status !== 2" @click="getDataList(2)" :loading="successLoading">
                        <template #icon>
                            <TheIcon icon="ant-design:check-outlined" :size="16" />
                        </template>
                        {{ $t('withdrawal_successful') }}
                    </n-button>
                    <n-button type="info" :secondary="params.status !== 3" @click="getDataList(3)" :loading="failLoading">
                        <template #icon>
                            <TheIcon icon="ant-design:close-outlined" :size="16" />
                        </template>
                        {{ $t('withdrawal_failed') }}
                    </n-button>
                </n-space>
            </n-form-item>
        </n-space>
        <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" />
        <addEditModal v-model:show="showModel" @getData="getData" :curItemdetail="curItemdetail" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
