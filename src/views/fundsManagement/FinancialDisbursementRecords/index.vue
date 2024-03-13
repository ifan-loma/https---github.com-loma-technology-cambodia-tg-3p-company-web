<script lang="tsx" setup>
    import { type DataTableColumns, NButton, NSpace } from 'naive-ui';
    import { TheIcon } from '@/components/custom/index';
    import { postfindBlackListIps } from '@/api';
    import { useList, useLoading } from '@/hooks';

    const { t } = useI18n();

    const params = ref<Request_API.DisbursementSearchParams>({
        pageNum: 1,
        pageSize: 20,
        startTime: '',
        endTime: '',
        searchType: 1,
        searchInput: '',
        orderNumber: '',
        searchTimeType: 1,
        operatedBy: '',
        auditedBy: '',
        status: '',
    });

    const FILTER_TYPE = [
        { value: 1, label: t('会员账户') },
        { value: 2, label: t('银行卡号') },
    ];

    const FILTER_TIME_TYPE = [
        { value: 1, label: t('创建订单时间') },
        { value: 2, label: t('出款时间') },
    ];

    // const STATUS = [
    //     { value: '', label: t('全部') },
    //     { value: 1, label: t('待出款') },
    //     { value: 2, label: t('出款成功') },
    //     { value: 3, label: t('出款失败') },
    // ];

    const { loading: allLoading, setLoading: setAllLoading } = useLoading();
    const { loading: pendingLoading, setLoading: setPendingLoading } = useLoading();
    const { loading: successLoading, setLoading: setSuccessLoading } = useLoading();
    const { loading: failLoading, setLoading: setFailLoading } = useLoading();

    const { range, dataList, tableLoading, searchLoading, resetLoading, pagination, handleQuery, handleReset, handleupdateRange, getData } = useList<
        Request_API.DisbursementSearchParams,
        Request_API.Disbursement
    >({
        params,
        queryMethod: postfindBlackListIps,
        rangeOptions: ['startTime', 'endTime'],
    });

    const columns: DataTableColumns<Request_API.Disbursement> = [
        {
            title: t('会员账户'),
            key: 'account',
            align: 'center',
            width: 150,
            fixed: 'left',
        },
        {
            title: t('手机号'),
            key: 'phoneNumber',
            align: 'center',
            width: 150,
        },
        {
            title: t('银行卡号'),
            key: 'cardNumber',
            align: 'center',
            width: 150,
        },
        {
            title: t('开户名'),
            key: 'accountName',
            align: 'center',
            width: 150,
        },
        {
            title: t('银行名称'),
            key: 'bankName',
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
            title: t('提款金额'),
            key: 'withdrawalAmount',
            align: 'center',
            width: 150,
            render(row) {
                return row.withdrawalAmount ? row.withdrawalAmount.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,') : '-';
            },
        },
        {
            title: t('实际到账金额'),
            key: 'actualAmount',
            align: 'center',
            width: 150,
            render(row) {
                return row.actualAmount ? row.actualAmount.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,') : '-';
            },
        },
        {
            title: t('手续费'),
            key: 'commission',
            align: 'center',
            width: 150,
            render(row) {
                return row.commission ? row.commission.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,') : '-';
            },
        },
        {
            title: t('创建订单时间'),
            key: 'orderCreated',
            align: 'center',
            width: 150,
        },
        {
            title: t('状态'),
            key: 'status',
            align: 'center',
            width: 150,
        },
        {
            title: t('审核操作人'),
            key: 'auditedBy',
            align: 'center',
            width: 150,
        },
        {
            title: t('审核时间'),
            key: 'auditedAt',
            align: 'center',
            width: 150,
        },
        {
            title: t('出款操作人'),
            key: 'operatedBy',
            align: 'center',
            width: 150,
        },
        {
            title: t('出款备注'),
            key: 'remark',
            align: 'center',
            width: 400,
            ellipsis: {
                tooltip: true,
            },
        },
        {
            title: t('出款时间'),
            key: 'payoutedAt',
            align: 'center',
            width: 150,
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
                <n-select class="w-180" v-model:value="params.searchType" :options="FILTER_TYPE" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.searchInput" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false">
                <n-select class="w-180" v-model:value="params.searchTimeType" :options="FILTER_TIME_TYPE" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="daterange"
                    :start-placeholder="$t('开始日期')"
                    :end-placeholder="$t('结束日期')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <n-form-item :label="$t('出款操作人')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.operatedBy" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-form-item :label="$t('审核操作人')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.auditedBy" :placeholder="$t('请输入')" />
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
            <n-form-item :label="$t('状态')" label-placement="left" :show-feedback="false">
                <n-space>
                    <n-button type="info" :secondary="params.status !== ''" @click="getDataList('')" :loading="allLoading">
                        <template #icon>
                            <TheIcon icon="ant-design:appstore-outlined" :size="16" />
                        </template>
                        {{ $t('全部') }}
                    </n-button>
                    <n-button type="info" :secondary="params.status !== 1" @click="getDataList(1)" :loading="pendingLoading">
                        <template #icon>
                            <TheIcon icon="ant-design:clock-circle-outlined" :size="16" />
                        </template>
                        {{ $t('待出款') }}
                    </n-button>
                    <n-button type="info" :secondary="params.status !== 2" @click="getDataList(2)" :loading="successLoading">
                        <template #icon>
                            <TheIcon icon="ant-design:check-outlined" :size="16" />
                        </template>
                        {{ $t('出款成功') }}
                    </n-button>
                    <n-button type="info" :secondary="params.status !== 3" @click="getDataList(3)" :loading="failLoading">
                        <template #icon>
                            <TheIcon icon="ant-design:close-outlined" :size="16" />
                        </template>
                        {{ $t('出款失败') }}
                    </n-button>
                </n-space>
            </n-form-item>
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
