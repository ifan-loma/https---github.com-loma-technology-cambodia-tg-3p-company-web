<script lang="tsx" setup>
    import { postWheelofFortuneActiveStatistics } from '@/api';
    import { useList } from '@/hooks';
    import { getToday } from '@/utils';
    import { DataTableColumns, NButton, NSpace } from 'naive-ui';

    const { t } = useI18n();

    const params = ref({
        pageNum: 1,
        pageSize: 20,
        activeType: 4,
        startDate: getToday().startDate.split(' ')[0],
        endDate: getToday().endDate.split(' ')[0],
    });

    const { range, tableLoading, searchLoading, resetLoading, pagination, handleQuery, handleupdateRange, handleReset, getData, dataList } = useList({
        params,
        queryMethod: postWheelofFortuneActiveStatistics,
        rangeOptions: ['startDate', 'endDate'],
    });

    const columns: DataTableColumns = [
        {
            title: t('date'),
            key: 'date',
            align: 'center',
        },
        {
            title: t('number_of_lottery'),
            key: 'lotteryPeopleNum',
            align: 'center',
            render(row) {
                return row.lotteryPeopleNum + '/' + row.lotteryNum;
            },
        },
        {
            title: t('number_of_free'),
            key: 'freeRotorPeopleNum',
            align: 'center',
            render(row) {
                return row.freeRotorPeopleNum + '/' + row.freeRotorNum;
            },
        },
        {
            title: t('number_of_super'),
            key: 'operated',
            align: 'center',
            render(row) {
                return row.supperRotorPeopleNum + '/' + row.supperRotorNum;
            },
        },
        {
            title: t('amount_of_free'),
            key: 'freeRotorAwardAmount',
            align: 'center',
        },
        {
            title: t('amount_spent'),
            key: 'superRotorSpendAmount',
            align: 'center',
        },
        {
            title: t('amount_of_super'),
            key: 'superRotorAwardAmount',
            align: 'center',
        },
        {
            title: t('free_transfer'),
            key: 'freeVipAmount',
            align: 'center',
        },
        {
            title: t('super_transfer'),
            key: 'superVipAmount',
            align: 'center',
        },
    ];

    //重置恢复初始化
    const _handleReset = () => {
        handleReset();
        range.value = [getToday().startTime, getToday().endTime];
        params.value.startDate = getToday().startDate.split(' ')[0];
        params.value.endDate = getToday().endDate.split(' ')[0];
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

        <n-button type="primary" @click="handleQuery" :loading="searchLoading">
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
    <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" :flex-height="undefined" />
</template>
