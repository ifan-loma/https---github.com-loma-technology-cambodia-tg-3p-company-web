<script lang="tsx" setup>
    import { postregisterOrRechargeActiveStatistics } from '@/api';
    import { useList } from '@/hooks';
    import { getToday } from '@/utils';
    import { DataTableColumns, DataTableCreateSummary, NButton, NSpace } from 'naive-ui';

    const { t } = useI18n();

    const params = ref({
        pageNum: 1,
        pageSize: 20,
        activeType: 8,
        startDate: getToday().startDate.split(' ')[0],
        endDate: getToday().endDate.split(' ')[0],
    });

    const {
        range,
        tableLoading,
        searchLoading,
        resetLoading,
        pagination,
        handleQuery,
        handleupdateRange,
        total,
        subtotal,
        handleReset,
        getData,
        dataList,
    } = useList({
        params,
        queryMethod: postregisterOrRechargeActiveStatistics,
        rangeOptions: ['startDate', 'endDate'],
        totalKey: 'totalStatistics',
        subtotalKey: 'subStatistics',
    });

    const columns: DataTableColumns = [
        {
            title: t('date'),
            key: 'date',
            align: 'center',
        },
        {
            title: t('claim_prize'),
            key: 'award',
            align: 'center',
        },
        {
            title: t('number_of_claimants'),
            key: 'quorum',
            align: 'center',
        },
        {
            title: t('number_of_invitations'),
            key: 'invite',
            align: 'center',
        },
        {
            title: t('Effective_invitation_number'),
            key: 'inviteValidity',
            align: 'center',
        },
    ];

    //总计
    const createSummary: DataTableCreateSummary = () => {
        return [
            {
                date: { value: h('span', { style: { fontWeight: 'bold' } }, t('subtotal')) },
                award: { value: h('span', { style: { fontWeight: 'bold' } }, subtotal.value?.award ?? '-') },
                quorum: { value: h('span', { style: { fontWeight: 'bold' } }, subtotal.value?.quorum ?? '-') },
                invite: { value: h('span', { style: { fontWeight: 'bold' } }, subtotal.value?.invite ?? '-') },
                inviteValidity: { value: h('span', { style: { fontWeight: 'bold' } }, subtotal.value?.inviteValidity ?? '-') },
            },
            {
                date: { value: h('span', { style: { fontWeight: 'bold' } }, t('total_')) },
                award: { value: h('span', { style: { fontWeight: 'bold' } }, total.value?.award ?? '-') },
                quorum: { value: h('span', { style: { fontWeight: 'bold' } }, total.value?.quorum ?? '-') },
                invite: { value: h('span', { style: { fontWeight: 'bold' } }, total.value?.invite ?? '-') },
                inviteValidity: { value: h('span', { style: { fontWeight: 'bold' } }, total.value?.inviteValidity ?? '-') },
            },
        ];
    };

    //重置恢复初始化
    const _handleReset = () => {
        handleReset();
        range.value = [getToday().startTime, getToday().endTime];
        params.value.startDate = getToday().startDate;
        params.value.endDate = getToday().endDate;
        dateType.value = 1;
    };

    //更修日期查询
    const dateType = ref(1);
    const setDataTime = (timeData: any, timestampData: any, type: number) => {
        dateType.value = type;
        params.value.startDate = timeData[0].split(' ')[0];
        params.value.endDate = timeData[1].split(' ')[0];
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
    <n-space inline class="my-10">
        <n-form-item :label="$t('statistical_period')" label-placement="left" :show-feedback="false">
            <n-date-picker
                class="w-280"
                v-model:value="range"
                type="daterange"
                :start-placeholder="$t('start_date')"
                :end-placeholder="$t('end_date')"
                @update:formatted-value="_handleupdateRange" />
        </n-form-item>

        <n-button type="success" @click="handleQuery" :loading="searchLoading">
            <template #icon>
                <TheIcon icon="ant-design:search-outlined" :size="16" />
            </template>
            {{ $t('query') }}
        </n-button>
        <n-button @click="_handleReset" type="warning" :loading="resetLoading">
            <template #icon>
                <TheIcon icon="ant-design:reload-outlined" :size="16" />
            </template>
            {{ $t('reset') }}
        </n-button>
    </n-space>
    <n-space justify="space-between" class="mb-2">
        <CustomDate @setDataTime="setDataTime" :dataType="dateType" />
    </n-space>
    <CustomdataTable
        :pagination="pagination"
        :summary="createSummary"
        summary-placement="bottom"
        :loading="tableLoading"
        :columns="columns"
        :data="dataList"
        :flex-height="undefined" />
</template>
