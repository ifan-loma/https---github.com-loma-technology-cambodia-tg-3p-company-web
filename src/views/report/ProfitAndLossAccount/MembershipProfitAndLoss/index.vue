<script lang="ts" setup>
    import { useList } from '@/hooks';
    import { NButton } from 'naive-ui';
    import { postMemberProfitLossPage, exportMemberProfitLossExport } from '@/api';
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
        betDateStart: '',
        betDateEnd: '',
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
    });

    function onlyAllowNumber(value: string) {
        return !value || /^\d+$/.test(value);
    }

    const {
        tableLoading,
        subtotal,
        total,
        dataList,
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
        queryMethod: postMemberProfitLossPage,
        totalKey: 'memberProfitLossSumVo',
        subtotalKey: 'memberProfitLossCurrentVo',
        rangeOptions: ['betDateStart', 'betDateEnd'],
        exportMethod: exportMemberProfitLossExport,
    });

    const columns = [
        {
            title: t('会员账号'),
            key: 'memberName',
            align: 'center',
            render(row: any) {
                return [
                    h(
                        NButton,
                        {
                            text: true,
                            type: 'primary',
                            onClick: () => viewdetail(row.name),
                        },
                        { default: () => row.name },
                    ),
                ];
            },
        },
        {
            title: t('VIP等级'),
            key: 'vipLevel',
            align: 'center',
        },
        {
            title: t('账号状态'),
            key: 'accountStatus',
            align: 'center',
        },
        {
            title: t('注单量'),
            key: 'discountAmount',
            align: 'center',
        },
        {
            title: t('投注金额'),
            key: 'betAmount',
            align: 'center',
        },
        {
            title: t('有效投注'),
            key: 'betEffectiveAmount',
            align: 'center',
        },
        {
            title: t('投注盈亏'),
            key: 'betWinLossAmount',
            align: 'center',
        },
        {
            title: t('返水金额'),
            key: 'backAmount',
            align: 'center',
        },
        {
            title: t('其他调整'),
            key: 'otherAmount',
            align: 'center',
        },
        {
            title: t('净盈亏'),
            key: 'netAmount',
            align: 'center',
        },
    ];

    const viewdetail = (row: any) => {
        console.log(row);
    };

    const summary = () => {
        return [
            {
                memberName: { value: [h('span', t('小计'))] },
                vipLevel: { value: h('span', subtotal.value.vipLevel) },
                accountStatus: { value: h('span', subtotal.value.accountStatus) },
                discountAmount: { value: h('span', subtotal.value.discountAmount) },
                betAmount: { value: h('span', subtotal.value.betAmount) },
                betEffectiveAmount: { value: h('span', subtotal.value.betEffectiveAmount) },
                betWinLossAmount: { value: h('span', subtotal.value.betWinLossAmount) },
                backAmount: { value: h('span', subtotal.value.backAmount) },
                otherAmount: { value: h('span', subtotal.value.otherAmount) },
                netAmount: { value: h('span', subtotal.value.netAmount) },
            },
            {
                memberName: { value: [h('span', t('总计'))] },
                vipLevel: { value: h('span', total.value.vipLevel) },
                accountStatus: { value: h('span', total.value.accountStatus) },
                discountAmount: { value: h('span', total.value.discountAmount) },
                betAmount: { value: h('span', total.value.betAmount) },
                betEffectiveAmount: { value: h('span', total.value.betEffectiveAmount) },
                betWinLossAmount: { value: h('span', total.value.betWinLossAmount) },
                backAmount: { value: h('span', total.value.backAmount) },
                otherAmount: { value: h('span', total.value.otherAmount) },
                netAmount: { value: h('span', total.value.netAmount) },
            },
        ];
    };
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space class="mb-10" :model="params" label-placement="left" inline>
            <n-form-item :label="$t('统计日期')" path="date" label-placement="left" :show-feedback="false">
                <n-date-picker class="w-320" type="daterange" v-model:value="range" clearable @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <n-form-item :label="$t('注单量')" label-placement="left" :show-feedback="false">
                <div class="items-center flex">
                    <n-input class="!w-160" v-model:value="params.betCountMin" :allow-input="onlyAllowNumber" />
                    <span class="px-4">-</span>
                    <n-input class="!w-160" v-model:value="params.betCountMax" :allow-input="onlyAllowNumber" />
                </div>
            </n-form-item>
            <n-form-item :label="$t('投注盈亏')" label-placement="left" :show-feedback="false">
                <div class="items-center flex">
                    <n-input class="!w-160" v-model:value="params.betWinAmountMin" :allow-input="onlyAllowNumber" />
                    <span class="px-4">-</span>
                    <n-input class="!w-160" v-model:value="params.betWinAmountMax" :allow-input="onlyAllowNumber" />
                </div>
            </n-form-item>
            <n-form-item :label="$t('会员账号')" path="type" label-placement="left" :show-feedback="false">
                <n-input class="!w-160" v-model:value="params.memberAccount" />
            </n-form-item>
            <n-form-item :label="$t('投注金额')" label-placement="left" :show-feedback="false">
                <div class="items-center flex">
                    <n-input class="!w-160" v-model:value="params.betAmountMin" :allow-input="onlyAllowNumber" />
                    <span class="px-4">-</span>
                    <n-input class="!w-160" v-model:value="params.betAmountMax" :allow-input="onlyAllowNumber" />
                </div>
            </n-form-item>
            <n-form-item :label="$t('净盈亏')" label-placement="left" :show-feedback="false">
                <div class="items-center flex">
                    <n-input class="!w-160" v-model:value="params.netWinAmountMin" :allow-input="onlyAllowNumber" />
                    <span class="px-4">-</span>
                    <n-input class="!w-160" v-model:value="params.netWinAmountMax" :allow-input="onlyAllowNumber" />
                </div>
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false">
                <n-space>
                    <n-button type="primary" :loading="searchLoading" @click="handleQuery" v-auth="'query'">
                        <template #icon>
                            <TheIcon icon="ant-design:search-outlined" :size="16" />
                        </template>
                        {{ $t('查询') }}
                    </n-button>
                    <n-button type="warning" :loading="resetLoading" @click="handleReset" v-auth="'query'">
                        <template #icon>
                            <TheIcon icon="ant-design:reload-outlined" :size="16" />
                        </template>
                        {{ $t('重置') }}
                    </n-button>
                    <n-button type="default" :loading="exportLoading" @click="handleExporttable($t('会员盈亏'))" v-auth="'export'">
                        <template #icon>
                            <TheIcon icon="ant-design:export-outlined" :size="16" />
                        </template>
                        {{ $t('导出') }}
                    </n-button>
                </n-space>
            </n-form-item>
        </n-space>
        <CustomdataTable :summary="summary" :columns="columns" :data="dataList" :loading="tableLoading" :pagination="pagination"></CustomdataTable>
    </CommonPage>
</template>

<style lang="scss" scoped></style>
