<script lang="ts" setup>
    import { exportDepositTakePageExport, postDepositTakePage } from '@/api';
    import { useList } from '@/hooks';
    import { getToday } from '@/utils';
    import { NButton } from 'naive-ui';

    defineOptions({
        name: 'AccessStatement',
    });

    const { t } = useI18n();

    const params = ref<any>({
        pageNum: 1,
        pageSize: 20,
        userType: 0,
        searchDateStart: getToday().startDate,
        searchDateEnd: getToday().endDate,
    });

    const {
        tableLoading,
        dataList,
        total,
        subtotal,
        range,
        getData,
        searchLoading,
        resetLoading,
        pagination,
        exportLoading,
        handleQuery,
        handleReset,
        handleExporttable,
        handleupdateRange,
    } = useList({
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
            title: t('number_of_withdrawals'),
            key: 'takeCount',
            align: 'center',
        },
        {
            title: t('number_of_large'),
            key: 'takeBigMemberCount',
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
                takeTotalAmount: { value: h('span', subtotal.value.takeTotalAmount) },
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

    //重置恢复初始化
    const _handleReset = () => {
        handleReset();
        range.value = [getToday().startTime, getToday().endTime];
        params.value.searchDateStart = getToday().startDate;
        params.value.searchDateEnd = getToday().endDate;
        dateType.value = 1;
    };

    //更修日期查询
    const dateType = ref(1);
    const setDataTime = (timeData: any, timestampData: any, type: number) => {
        dateType.value = type;
        params.value.searchDateStart = timeData[0];
        params.value.searchDateEnd = timeData[1];
        range.value = [];
        range.value[0] = timestampData[0];
        range.value[1] = timestampData[1];
        getData();
    };

    const _handleupdateRange = (val: any) => {
        dateType.value = 0;
        handleupdateRange(val);
    };

    //初始化默认今日
    onMounted(() => {
        range.value = [getToday().startTime, getToday().endTime];
    });
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-10 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('date')" path="date" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="datetimerange"
                    :default-time="['00:00:00', '23:59:59']"
                    :start-placeholder="$t('start_date')"
                    :end-placeholder="$t('end_date')"
                    @update:formatted-value="_handleupdateRange" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false">
                <n-space>
                    <n-button type="success" :loading="searchLoading" @click="handleQuery">
                        <template #icon>
                            <TheIcon icon="ant-design:search-outlined" :size="16" />
                        </template>
                        {{ $t('query') }}
                    </n-button>
                    <n-button type="warning" :loading="resetLoading" @click="_handleReset">
                        <template #icon>
                            <TheIcon icon="ant-design:reload-outlined" :size="16" />
                        </template>
                        {{ $t('reset') }}
                    </n-button>
                </n-space>
            </n-form-item>
        </n-space>

        <n-space justify="space-between" class="mb-2">
            <CustomDate @setDataTime="setDataTime" :dataType="dateType" />
            <n-button type="primary" :loading="exportLoading" @click="handleExporttable($t('access_report'))">
                <template #icon>
                    <TheIcon icon="ant-design:export-outlined" :size="16" />
                </template>
                {{ $t('export') }}
            </n-button>
        </n-space>
        <CustomdataTable :summary="summary" :columns="columns" :data="dataList" :loading="tableLoading" :pagination="pagination"></CustomdataTable>
    </CommonPage>
</template>
