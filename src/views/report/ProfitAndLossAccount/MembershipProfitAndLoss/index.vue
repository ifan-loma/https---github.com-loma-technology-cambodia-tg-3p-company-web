<script lang="tsx" setup>
    import { exportMemberProfitLossExport, postMemberProfitLossPage } from '@/api';
    import { useList } from '@/hooks';
    import { getToday } from '@/utils';
    import { NButton } from 'naive-ui';
    import { TheIcon } from '~/src/components/custom';

    defineOptions({
        name: 'MembershipProfitAndLoss',
    });
    const { t } = useI18n();

    interface paramsType {
        pageNum: number;
        pageSize: number;
        betDateStart: string;
        betDateEnd: string;
        betCountMin: number;
        betCountMax: number;
        betWinAmountMin: number;
        betWinAmountMax: number;
        memberId: number;
        memberAccount: string;
        betAmountMin: number;
        betAmountMax: number;
        netWinAmountMin: number;
        netWinAmountMax: number;
    }

    interface responseType {}

    const params = ref<any>({
        pageNum: 1,
        pageSize: 20,
        betCountMin: null,
        betCountMax: null,
        betWinAmountMin: null,
        betWinAmountMax: null,
        memberId: null,
        memberAccount: '',
        betAmountMin: null,
        betAmountMax: null,
        netWinAmountMin: null,
        netWinAmountMax: null,
        betDateStart: getToday().startDate,
        betDateEnd: getToday().endDate,
    });

    function onlyAllowNumber(value: string) {
        return !value || /^-?\d*$/.test(value);
    }

    const {
        tableLoading,
        subtotal,
        total,
        dataList,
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
    } = useList<paramsType, responseType>({
        params,
        queryMethod: postMemberProfitLossPage,
        totalKey: 'memberProfitLossSumVo',
        subtotalKey: 'memberProfitLossCurrentVo',
        rangeOptions: ['betDateStart', 'betDateEnd'],
        exportMethod: exportMemberProfitLossExport,
    });

    const ACCOUNTSTATUS = {
        1: t('normal'),
        0: t('frozen'),
    };

    const ACCOUNTSTATUSCOLOR = {
        1: 'success',
        0: 'error',
    };
    const columns = [
        {
            title: t('member_account'),
            key: 'memberName',
            align: 'center',
            render(row: any) {
                return [
                    h(
                        NButton,
                        {
                            text: true,
                            type: 'primary',
                            onClick: () => viewdetail(row.memberName),
                        },
                        { default: () => row.memberName },
                    ),
                ];
            },
        },
        {
            title: t('vip_level'),
            key: 'vipLevel',
            align: 'center',
        },
        {
            title: t('account_status_'),
            key: 'accountStatus',
            align: 'center',
            render(row: any) {
                return (
                    <NButton text type={ACCOUNTSTATUSCOLOR[row.accountStatus]}>
                        {{ default: () => ACCOUNTSTATUS[row.accountStatus] }}
                    </NButton>
                );
            },
        },
        {
            title: t('bet_slip'),
            key: 'betCount',
            align: 'center',
        },
        {
            title: t('betting_amount'),
            key: 'betAmount',
            align: 'center',
        },
        {
            title: t('valid_bet'),
            key: 'betEffectiveAmount',
            align: 'center',
        },
        {
            title: t('betting_profit'),
            key: 'betWinLossAmount',
            align: 'center',
            render(row: any) {
                return (
                    <NButton text type={row.betWinLossAmount > 0 ? 'success' : row.betWinLossAmount < 0 ? 'error' : ''}>
                        {{
                            default: () => row.betWinLossAmount,
                            icon: () => (
                                <TheIcon
                                    icon={
                                        row.betWinLossAmount > 0
                                            ? 'ant-design:arrow-up-outlined'
                                            : row.betWinLossAmount < 0
                                            ? 'ant-design:arrow-down-outlined'
                                            : ''
                                    }
                                />
                            ),
                        }}
                    </NButton>
                );
            },
        },
        {
            title: t('rebate_amount'),
            key: 'backAmount',
            align: 'center',
        },
        {
            title: t('other_adjustments'),
            key: 'otherAmount',
            align: 'center',
        },
        {
            title: t('net_profit'),
            key: 'netAmount',
            align: 'center',
            render(row: any) {
                return (
                    <NButton text type={row.netAmount > 0 ? 'success' : row.netAmount < 0 ? 'error' : ''}>
                        {{
                            default: () => row.netAmount,
                            icon: () => (
                                <TheIcon
                                    icon={
                                        row.netAmount > 0 ? 'ant-design:arrow-up-outlined' : row.netAmount < 0 ? 'ant-design:arrow-down-outlined' : ''
                                    }
                                />
                            ),
                        }}
                    </NButton>
                );
            },
        },
    ];

    const viewdetail = (row: any) => {
        console.log(row);
    };

    const summary = () => {
        return [
            {
                memberName: { value: [h('span', t('subtotal'))] },
                vipLevel: { value: h('span', subtotal.value.vipLevel) },
                accountStatus: { value: h('span', subtotal.value.accountStatus) },
                discountAmount: { value: h('span', subtotal.value.discountAmount) },
                betAmount: { value: h('span', subtotal.value.betAmount) },
                betEffectiveAmount: { value: h('span', subtotal.value.betEffectiveAmount) },
                betWinLossAmount: {
                    value: h(
                        'span',
                        {
                            style: {
                                color: Number(total.value.betWinLossAmount) > 0 ? 'green' : Number(total.value.betWinLossAmount) < 0 ? 'red' : '',
                                fontWeight: 'bold',
                            },
                        },
                        total.value.betWinLossAmount,
                    ),
                },
                backAmount: { value: h('span', subtotal.value.backAmount) },
                otherAmount: { value: h('span', subtotal.value.otherAmount) },
                netAmount: {
                    value: h(
                        'span',
                        {
                            style: {
                                color: Number(total.value.netAmount) > 0 ? 'green' : Number(total.value.netAmount) < 0 ? 'red' : '',
                                fontWeight: 'bold',
                            },
                        },
                        total.value.netAmount,
                    ),
                },
            },
            {
                memberName: { value: [h('span', t('total_'))] },
                vipLevel: { value: h('span', total.value.vipLevel) },
                accountStatus: { value: h('span', total.value.accountStatus) },
                discountAmount: { value: h('span', total.value.discountAmount) },
                betAmount: { value: h('span', total.value.betAmount) },
                betEffectiveAmount: { value: h('span', total.value.betEffectiveAmount) },
                betWinLossAmount: {
                    value: h(
                        'span',
                        {
                            style: {
                                color: Number(total.value.betWinLossAmount) > 0 ? 'green' : Number(total.value.betWinLossAmount) < 0 ? 'red' : '',
                                fontWeight: 'bold',
                            },
                        },
                        total.value.betWinLossAmount,
                    ),
                },
                backAmount: { value: h('span', total.value.backAmount) },
                otherAmount: { value: h('span', total.value.otherAmount) },
                netAmount: {
                    value: h(
                        'span',
                        {
                            style: {
                                color: Number(total.value.netAmount) > 0 ? 'green' : Number(total.value.netAmount) < 0 ? 'red' : '',
                                fontWeight: 'bold',
                            },
                        },
                        total.value.netAmount,
                    ),
                },
            },
        ];
    };
    //重置恢复初始化
    const _handleReset = () => {
        handleReset();
        range.value = [getToday().startTime, getToday().endTime];
        params.value.betDateStart = getToday().startDate;
        params.value.betDateEnd = getToday().endDate;
        dateType.value = 1;
    };

    //更修日期查询
    const dateType = ref(1);
    const setDataTime = (timeData: any, timestampData: any, type: number) => {
        dateType.value = type;
        params.value.betDateStart = timeData[0];
        params.value.betDateEnd = timeData[1];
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
        <n-space class="mb-10" :model="params" label-placement="left" inline>
            <n-form-item :label="$t('bet_slip')" label-placement="left" :show-feedback="false">
                <div class="items-center flex">
                    <n-input class="!w-140" v-model:value="params.betCountMin" :allow-input="onlyAllowNumber" />
                    <span class="px-4">-</span>
                    <n-input class="!w-140" v-model:value="params.betCountMax" :allow-input="onlyAllowNumber" />
                </div>
            </n-form-item>
            <n-form-item :label="$t('betting_profit')" label-placement="left" :show-feedback="false">
                <div class="items-center flex">
                    <n-input class="!w-140" v-model:value="params.betWinAmountMin" :allow-input="onlyAllowNumber" />
                    <span class="px-4">-</span>
                    <n-input class="!w-140" v-model:value="params.betWinAmountMax" :allow-input="onlyAllowNumber" />
                </div>
            </n-form-item>
            <n-form-item :label="$t('betting_amount')" label-placement="left" :show-feedback="false">
                <div class="items-center flex">
                    <n-input class="!w-140" v-model:value="params.betAmountMin" :allow-input="onlyAllowNumber" />
                    <span class="px-4">-</span>
                    <n-input class="!w-140" v-model:value="params.betAmountMax" :allow-input="onlyAllowNumber" />
                </div>
            </n-form-item>
            <n-form-item :label="$t('net_profit')" label-placement="left" :show-feedback="false">
                <div class="items-center flex">
                    <n-input class="!w-140" v-model:value="params.netWinAmountMin" :allow-input="onlyAllowNumber" />
                    <span class="px-4">-</span>
                    <n-input class="!w-140" v-model:value="params.netWinAmountMax" :allow-input="onlyAllowNumber" />
                </div>
            </n-form-item>
            <n-form-item :label="$t('member_account')" path="type" label-placement="left" :show-feedback="false">
                <n-input class="!w-140" v-model:value="params.memberAccount" />
            </n-form-item>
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
                    <n-button type="primary" :loading="searchLoading" @click="handleQuery">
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
            <n-button-group>
                <n-button type="info" :loading="exportLoading" @click="handleExporttable($t('member_profit_and'))">
                    <template #icon>
                        <TheIcon icon="ant-design:export-outlined" :size="16" />
                    </template>
                    {{ $t('export') }}
                </n-button>
            </n-button-group>
        </n-space>
        <CustomdataTable :summary="summary" :columns="columns" :data="dataList" :loading="tableLoading" :pagination="pagination"></CustomdataTable>
    </CommonPage>
</template>

<style lang="scss" scoped></style>
