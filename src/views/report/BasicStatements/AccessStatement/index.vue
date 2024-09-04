<script lang="ts" setup>
    import { useList } from '@/hooks';
    import { NButton } from 'naive-ui';
    import { postDepositTakePage, exportDepositTakePageExport } from '@/api';
    const { t } = useI18n();

    interface paramsType {
        date: null;
        type: number;
        name: string;
        min: string;
        max: string;
    }

    interface responseType {}

    const params = ref<any>({
        pageNum: 1,
        pageSize: 20,
        searchDateStart: '',
        searchDateEnd: '',
        userType: 0,
    });

    const {
        tableLoading,
        dataList,
        total,
        subtotal,
        range,
        searchLoading,
        resetLoading,
        pagination,
        exportLoading,
        handleQuery,
        handleReset,
        handleExporttable,
        handleupdateRange,
    } = useList<paramsType, responseType>({
        params,
        queryMethod: postDepositTakePage,
        totalKey: 'merchantDepositTakeAnyVo',
        subtotalKey: 'merchantDepositTakeCurrentVo',
        rangeOptions: ['searchDateStart', 'searchDateEnd'],
        exportMethod: exportDepositTakePageExport,
    });

    const columns = [
        {
            title: t('date'),
            key: 'depositTakeTime',
            align: 'center',
        },
        {
            title: t('number_of_depositors'),
            key: 'depositMemberCount',
            align: 'center',
        },
        {
            title: t('number_of_deposits'),
            key: 'depositCount',
            align: 'center',
        },
        {
            title: t('total_deposit_amount'),
            key: 'depositTotalAmount',
            align: 'center',
        },
        {
            title: t('number_of_withdrawers'),
            key: 'takeMemberCount',
            align: 'center',
        },
        {
            title: t('number_of_large'),
            key: 'takeBigMemberCount',
            align: 'center',
        },
        {
            title: t('number_of_withdrawals'),
            key: 'takeCount',
            align: 'center',
        },
        {
            title: t('large_withdrawal'),
            key: 'takeBigCount',
            align: 'center',
        },
        {
            title: t('large_withdrawal_amount'),
            key: 'takeBigAmount',
            align: 'center',
        },
        {
            title: t('total_withdrawal_amount'),
            key: 'takeTotalAmount',
            align: 'center',
        },
        {
            title: t('deposit_and_withdrawal'),
            key: 'depositTakeDiffAmount',
            align: 'center',
        },
    ];

    const summary = () => {
        return [
            {
                depositTakeTime: { value: [h('span', t('subtotal'))] },
                depositMemberCount: { value: h('span', subtotal.value.depositMemberCount) },
                depositCount: { value: h('span', subtotal.value.depositCount) },
                depositTotalAmount: { value: h('span', subtotal.value.depositTotalAmount) },
                takeMemberCount: { value: h('span', subtotal.value.takeMemberCount) },
                takeBigMemberCount: { value: h('span', subtotal.value.takeBigMemberCount) },
                takeCount: { value: h('span', subtotal.value.takeCount) },
                takeBigCount: { value: h('span', subtotal.value.takeBigCount) },
                takeBigAmount: { value: h('span', subtotal.value.takeBigAmount) },
                depositTakeDiffAmount: { value: h('span', subtotal.value.depositTakeDiffAmount) },
            },
            {
                depositTakeTime: { value: [h('span', t('total_'))] },
                depositMemberCount: { value: h('span', total.value.depositMemberCount) },
                depositCount: { value: h('span', total.value.depositCount) },
                depositTotalAmount: { value: h('span', total.value.depositTotalAmount) },
                takeMemberCount: { value: h('span', total.value.takeMemberCount) },
                takeBigMemberCount: { value: h('span', total.value.takeBigMemberCount) },
                takeCount: { value: h('span', total.value.takeCount) },
                takeBigCount: { value: h('span', total.value.takeBigCount) },
                takeBigAmount: { value: h('span', total.value.takeBigAmount) },
                takeTotalAmount: { value: h('span', total.value.takeTotalAmount) },
                depositTakeDiffAmount: { value: h('span', total.value.depositTakeDiffAmount) },
            },
        ];
    };
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('date')" path="date" label-placement="left" :show-feedback="false">
                <n-date-picker class="w-320" type="daterange" v-model:value="range" clearable @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false">
                <n-space>
                    <n-button type="primary" :loading="searchLoading" @click="handleQuery" v-auth="'query'">
                        <template #icon>
                            <TheIcon icon="ant-design:search-outlined" :size="16" />
                        </template>
                        {{ $t('query') }}
                    </n-button>
                    <n-button type="warning" :loading="resetLoading" @click="handleReset" v-auth="'query'">
                        <template #icon>
                            <TheIcon icon="ant-design:reload-outlined" :size="16" />
                        </template>
                        {{ $t('reset') }}
                    </n-button>
                    <n-button type="default" :loading="exportLoading" @click="handleExporttable($t('access_report'))" v-auth="'export'">
                        <template #icon>
                            <TheIcon icon="ant-design:export-outlined" :size="16" />
                        </template>
                        {{ $t('export') }}
                    </n-button>
                </n-space>
            </n-form-item>
        </n-space>

        <CustomdataTable :summary="summary" :columns="columns" :data="dataList" :loading="tableLoading" :pagination="pagination"></CustomdataTable>
    </CommonPage>
</template>

<style lang="scss" scoped></style>
