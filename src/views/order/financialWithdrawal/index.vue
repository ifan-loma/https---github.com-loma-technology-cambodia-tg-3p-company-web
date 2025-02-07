<script setup lang="tsx">
    import { findMemberPaymentOutByCo } from '@/api';
    import { TheIcon } from '@/components/custom';
    import { useCurrencyList, useList } from '@/hooks';
    import { useUserStore } from '@/store';
    import { getToday } from '@/utils';
    import { DataTableColumns, NAvatar, NButton, NImage, NSpace, NTag } from 'naive-ui';
    import audit from './audit.vue';
    import { ORDERSTATUS, RECHARGEMETHOD, RECHARGETYPE } from './index';

    defineOptions({
        name: 'financialWithdrawal',
    });

    const { t } = useI18n();
    const { currencyOptions } = useCurrencyList();

    const params = ref({
        pageNum: 1,
        pageSize: 20,
        currencyId: '', //币种Id
        memberAccountNumber: '', //会员账号
        orderNo: '', //订单号
        startTime: getToday().startDate, //开始时间
        endTime: getToday().endDate, //结束时间
    });

    const {
        dataList,
        tableLoading,
        pagination,
        total,
        curItemdetail,
        range,
        getData,
        handleQuery,
        handleReset,
        resetLoading,
        searchLoading,
        showModel,
        handleupdateRange,
        handleShowModal,
    } = useList({
        params,
        queryMethod: findMemberPaymentOutByCo,
        rangeOptions: ['startTime', 'endTime'],
        totalKey: 'total',
        isInit: false,
    });

    const columns: DataTableColumns = [
        {
            title: t('member_account'),
            key: 'memberAccountNumber',
            align: 'center',
            width: 120,
            fixed: 'left',
        },
        {
            title: t('order_number'),
            key: 'orderNo',
            align: 'center',
            width: 240,
            fixed: 'left',
        },
        {
            title: t('Renren_loan_account'),
            key: 'recommender',
            align: 'center',
            width: 160,
        },
        {
            title: t('agent_account'),
            key: 'agentAccName',
            align: 'center',
            width: 160,
        },

        {
            title: t('Before_changing_amount'),
            key: 'beforeAmount',
            align: 'center',
            width: 120,
        },
        {
            title: t('Change_amount'),
            key: 'amount',
            align: 'center',
            width: 120,
        },
        {
            title: t('After_the_amount'),
            key: 'afterAmount',
            align: 'center',
            width: 120,
        },
        {
            title: t('withdrawal_type'),
            key: 'rechargeType',
            align: 'center',
            width: 120,
            render(row: any) {
                return RECHARGETYPE[row.rechargeType];
            },
        },
        {
            title: t('turnover_multiplier_'),
            key: 'codingRatio',
            align: 'center',
            width: 120,
        },
        {
            title: t('currency'),
            key: 'currencyId',
            align: 'center',
            width: 140,
            render(row: any) {
                const item = currencyOptions.value.filter((item: any) => item.value == row.currencyId)[0];
                return item ? (
                    <NButton text>{{ default: () => item.label, icon: () => <NAvatar src={item.icon} size={16} round></NAvatar> }}</NButton>
                ) : (
                    '--'
                );
            },
        },
        {
            title: t('Change_the_type_name'),
            key: 'changeTypeName',
            align: 'center',
            width: 120,
        },
        {
            title: t('Method_of_issuing'),
            key: 'rechargeMethod',
            align: 'center',
            render(row: any) {
                return RECHARGEMETHOD[row.rechargeMethod];
            },
        },
        {
            title: t('order_status'),
            key: 'orderStatus',
            align: 'center',
            width: 120,
            render(row: any) {
                return (
                    <NTag
                        size="small"
                        dashed
                        type={row.orderStatus.toString() === '1' ? 'error' : row.orderStatus.toString() === '2' ? 'success' : 'default'}>
                        {{
                            default: () => ORDERSTATUS[row.orderStatus],
                        }}
                    </NTag>
                );
            },
        },
        {
            title: t('Exporter'),
            key: 'remitterName',
            align: 'center',
            width: 120,
        },
        {
            title: t('Deposit_address'),
            key: 'bankCardnumber',
            align: 'center',
            width: 180,
        },
        {
            title: t('Deposit_bankName'),
            key: 'bankName',
            align: 'center',
        },
        {
            title: t('certificate'),
            key: 'voucher',
            align: 'center',
            width: 180,
            render(row: any) {
                return row.voucher ? <NImage src={row.voucher} width={80}></NImage> : '-';
            },
        },
        {
            title: t('Whether_to_get_the_first_payment'),
            key: 'isFirst',
            align: 'center',
            width: 120,
            render(row: any) {
                return (
                    <NTag type={row.isFirst.toString() === '0' ? 'error' : 'success'}>
                        {{ default: () => (row.isFirst.toString() === '0' ? t('no') : t('yes')) }}
                    </NTag>
                );
            },
        },
        {
            title: t('remark'),
            key: 'remark',
            align: 'center',
            width: 200,
            ellipsis: {
                tooltip: true,
            },
        },
        {
            title: t('creation_time'),
            key: 'createdTime',
            align: 'center',
            width: 170,
        },
        {
            title: t('creator'),
            key: 'createdBy',
            align: 'center',
        },
        {
            title: t('Approval_Time'),
            key: 'approveTime',
            align: 'center',
            width: 170,
        },
        {
            title: t('Approver'),
            key: 'approveBy',
            align: 'center',
        },
        {
            title: t('update_time'),
            key: 'updatedTime',
            align: 'center',
            width: 170,
        },
        {
            title: t('updater'),
            key: 'updatedBy',
            align: 'center',
        },
        {
            title: t('operation'),
            key: 'operate',
            align: 'center',
            fixed: 'right',
            width: 160,
            render(row: any) {
                return (
                    <NSpace items-center justify="center">
                        <NButton size="small" text type="primary" onClick={() => handleShowModal(row)}>
                            {{ default: () => t('Submit_Result'), icon: () => <TheIcon icon="icon-park-outline:audit" /> }}
                        </NButton>
                    </NSpace>
                );
            },
        },
    ];

    const summary = () => {
        return [
            {
                memberAccountNumber: {
                    value: [
                        h(
                            'span',
                            {
                                style: {
                                    fontWeight: 'bold',
                                    color: 'red',
                                },
                            },
                            t('total_'),
                        ),
                    ],
                },
                beforeAmount: {
                    value: h(
                        'span',
                        { style: { color: total.value.totalAfterAmount < 0 ? 'red' : '', fontWeight: '700' } },
                        total.value.totalAfterAmount,
                    ),
                },
                amount: {
                    value: h('span', { style: { color: total.value.totalAmount < 0 ? 'red' : '', fontWeight: '700' } }, total.value.totalAmount),
                },
                afterAmount: {
                    value: h(
                        'span',
                        { style: { color: total.value.totalBeforeAmount < 0 ? 'red' : '', fontWeight: '700' } },
                        total.value.totalBeforeAmount,
                    ),
                },
            },
        ];
    };

    //重置恢复初始化
    const _handleReset = () => {
        handleReset();
        range.value = [getToday().startTime, getToday().endTime];
        params.value.startTime = getToday().startDate;
        params.value.endTime = getToday().endDate;
        dateType.value = 1;
    };

    //更修日期查询
    const dateType = ref(1);
    const setDataTime = (timeData: any, timestampData: any, type: number) => {
        dateType.value = type;
        params.value.startTime = timeData[0];
        params.value.endTime = timeData[1];
        range.value = [];
        range.value[0] = timestampData[0];
        range.value[1] = timestampData[1];
        getData();
    };

    const _handleupdateRange = (val: any) => {
        dateType.value = 0;
        handleupdateRange(val);
    };
    onActivated(() => {
        getData();
    });

    const userStore = useUserStore();
    watch(
        () => userStore.getWsData,
        (res: any) => {
            if (res.data.orderType.toString() === '4') getData();
        },
    );

    onMounted(() => {
        range.value = [getToday().startTime, getToday().endTime];
    });
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full flex-col">
        <n-space inline class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('member_account')">
                <n-input v-model:value="params.memberAccountNumber" :placeholder="$t('member_account')" clearable class="!w-120"></n-input>
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('order_number')">
                <n-input v-model:value="params.orderNo" :placeholder="$t('order_number')" clearable class="!w-160"></n-input>
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('currency')">
                <n-select v-model:value="params.currencyId" :options="currencyOptions" class="w-140!" @update:value="getData()" />
            </n-form-item>
            <n-form-item :label="$t('creation_time')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="datetimerange"
                    :default-time="['00:00:00', '23:59:59']"
                    :start-placeholder="$t('start_date')"
                    :end-placeholder="$t('end_date')"
                    @update:formatted-value="_handleupdateRange" />
            </n-form-item>
            <n-button type="success" @click="handleQuery" :loading="searchLoading" v-auth="'merchantList:query'">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" />
                </template>
                {{ $t('query') }}
            </n-button>
            <n-button @click="_handleReset" type="warning" :loading="resetLoading" v-auth="'merchantList:reset'">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" />
                </template>
                {{ $t('reset') }}
            </n-button>
        </n-space>
        <n-space justify="space-between" class="mb-2">
            <CustomDate @setDataTime="setDataTime" :dataType="dateType" />
        </n-space>
        <CustomdataTable
            :summary="summary"
            :loading="tableLoading"
            summary-placement="bottom"
            :columns="columns"
            :pagination="pagination"
            :data="dataList" />
        <audit v-model:show="showModel" :curItemdetail="curItemdetail" @getData="getData" />
    </CommonPage>
</template>
