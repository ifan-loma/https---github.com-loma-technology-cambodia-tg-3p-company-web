<script lang="ts" setup>
    import { useList } from '@/hooks';
    import { NButton } from 'naive-ui';
    import { postMemberProfitLossPage } from '@/api';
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

    const params = ref<paramsType>({
        pageNum: 1,
        pageSize: 20,
        betDateStart: '',
        betDateEnd: '',
        betCountMin: 0,
        betCountMax: 0,
        betWinAmountMin: 0,
        betWinAmountMax: 0,
        memberId: 0,
        memberAccount: '',
        betAmountMin: 0,
        betAmountMax: 0,
        netWinAmountMin: 0,
        netWinAmountMax: 0,
    });

    const venueTypeOptions = [];

    const { tableLoading, dataList, range, searchLoading, resetLoading, pagination, handleQuery, handleReset, handleExporttable, handleupdateRange } =
        useList<paramsType, responseType>({
            params,
            queryMethod: postMemberProfitLossPage,
            totalKey: 'memberProfitLossSumVo',
            rangeOptions: ['betDateStart', 'betDateEnd'],
        });

    const columns = [
        {
            title: t('会员账号'),
            key: 'memberId',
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
            key: 'betAmount',
            align: 'center',
        },
        {
            title: t('投注金额'),
            key: 'betEffectiveAmount',
            align: 'center',
        },
        {
            title: t('有效投注'),
            key: 'betWinLossAmount',
            align: 'center',
        },
        {
            title: t('投注盈亏'),
            key: 'backAmount',
            align: 'center',
        },
        {
            title: t('返水金额'),
            key: 'discountAmount',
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
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space class="mb-10" :model="params" label-placement="left" inline>
            <n-form-item :label="$t('统计日期')" path="date" label-placement="left" :show-feedback="false">
                <n-date-picker class="w-320" type="daterange" v-model:value="range" clearable @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <n-form-item :label="$t('注单量')" label-placement="left" :show-feedback="false">
                <div class="items-center flex">
                    <n-input class="!w-160" />
                    <span class="px-4">-</span>
                    <n-input class="!w-160" />
                </div>
            </n-form-item>
            <n-form-item :label="$t('投注盈亏')" label-placement="left" :show-feedback="false">
                <div class="items-center flex">
                    <n-input class="!w-160" />
                    <span class="px-4">-</span>
                    <n-input class="!w-160" />
                </div>
            </n-form-item>
            <n-form-item :label="$t('会员账号')" path="type" label-placement="left" :show-feedback="false">
                <n-select class="w-180" :options="venueTypeOptions" />
            </n-form-item>
            <n-form-item :label="$t('投注金额')" label-placement="left" :show-feedback="false">
                <div class="items-center flex">
                    <n-input class="!w-160" />
                    <span class="px-4">-</span>
                    <n-input class="!w-160" />
                </div>
            </n-form-item>
            <n-form-item :label="$t('净盈亏')" label-placement="left" :show-feedback="false">
                <div class="items-center flex">
                    <n-input class="!w-160" />
                    <span class="px-4">-</span>
                    <n-input class="!w-160" />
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
                    <n-button type="default" @click="handleExporttable('场馆.xlsx')" v-auth="'export'">
                        <template #icon>
                            <TheIcon icon="ant-design:export-outlined" :size="16" />
                        </template>
                        {{ $t('导出') }}
                    </n-button>
                </n-space>
            </n-form-item>
        </n-space>
        <CustomdataTable :columns="columns" :data="dataList" :loading="tableLoading" :pagination="pagination"></CustomdataTable>
    </CommonPage>
</template>

<style lang="scss" scoped></style>
