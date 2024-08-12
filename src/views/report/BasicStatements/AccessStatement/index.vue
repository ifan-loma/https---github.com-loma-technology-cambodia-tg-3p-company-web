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
            title: t('日期'),
            key: 'depositTakeTime',
            align: 'center',
        },
        {
            title: t('存款人数'),
            key: 'depositMemberCount',
            align: 'center',
        },
        {
            title: t('存款次数'),
            key: 'depositCount',
            align: 'center',
        },
        {
            title: t('存款总额'),
            key: 'depositTotalAmount',
            align: 'center',
        },
        {
            title: t('取款人数'),
            key: 'takeMemberCount',
            align: 'center',
        },
        {
            title: t('大额取款人数'),
            key: 'takeBigMemberCount',
            align: 'center',
        },
        {
            title: t('取款次数'),
            key: 'takeCount',
            align: 'center',
        },
        {
            title: t('大额取款次'),
            key: 'takeBigCount',
            align: 'center',
        },
        {
            title: t('大额取款金额'),
            key: 'takeBigAmount',
            align: 'center',
        },
        {
            title: t('取款总额'),
            key: 'takeTotalAmount',
            align: 'center',
        },
        {
            title: t('存取差'),
            key: 'depositTakeDiffAmount',
            align: 'center',
        },
    ];

    const summary = () => {
        return [
            {
                depositTakeTime: { value: [h('span', t('小计'))] },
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
                depositTakeTime: { value: [h('span', t('总计'))] },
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
            <n-form-item :label="$t('日期')" path="date" label-placement="left" :show-feedback="false">
                <n-date-picker class="w-320" type="daterange" v-model:value="range" clearable @update:formatted-value="handleupdateRange" />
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
                    <n-button type="default" :loading="exportLoading" @click="handleExporttable($t('存取报表'))" v-auth="'export'">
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
