<script lang="tsx" setup>
    import { NButton, NSpace, type DataTableColumns } from 'naive-ui';

    import { postactivityRecordsList } from '@/api';
    import { useList } from '@/hooks';

    const { t } = useI18n();

    const params = ref<Request_API.activityRecordsParams>({
        pageNum: 1,
        pageSize: 20,
        activeType: 4,
        memberAccount: '',
        awardMatter: '',
        startDate: '',
        endDate: '',
    });

    const { range, dataList, tableLoading, searchLoading, resetLoading, pagination, handleQuery, handleReset, handleupdateRangeWithoutTime } =
        useList<Request_API.activityRecordsParams, Request_API.activityRecordsRes>({
            params,
            queryMethod: postactivityRecordsList,

            rangeOptions: ['startDate', 'endDate'],
        });

    const columns: DataTableColumns<Request_API.activityRecordsRes> = [
        {
            title: t('member_account_'),
            key: 'memberAccount',
            align: 'center',
            width: 200,
        },
        {
            title: t('lottery_time'),
            key: 'date',
            align: 'center',
            width: 200,
        },
        {
            title: t('prize_type'),
            key: 'awardMatter',
            align: 'center',
            width: 200,
        },
        {
            title: t('amount'),
            key: 'awardAmount',
            align: 'center',
            width: 400,
        },
    ];
</script>

<template>
    <n-space inline class="mb-10">
        <n-form-item label-placement="left" :show-feedback="false" :label="$t('member_account_')">
            <CustomInput v-model:value="params.memberAccount" />
        </n-form-item>
        <n-form-item label-placement="left" :show-feedback="false" :label="$t('prize_type')">
            <CustomInput v-model:value="params.awardMatter" />
        </n-form-item>
        <n-form-item :label="$t('lottery_time')" label-placement="left" :show-feedback="false">
            <n-date-picker
                v-model:value="range"
                type="daterange"
                :start-placeholder="$t('start_date')"
                :end-placeholder="$t('end_date')"
                @update:formatted-value="handleupdateRangeWithoutTime" />
        </n-form-item>
        <n-button type="primary" @click="handleQuery" :loading="searchLoading">
            <template #icon>
                <TheIcon icon="ant-design:search-outlined" :size="16" />
            </template>
            {{ $t('query') }}
        </n-button>
        <n-button @click="handleReset" type="warning" :loading="resetLoading">
            <template #icon>
                <TheIcon icon="ant-design:reload-outlined" :size="16" />
            </template>
            {{ $t('reset') }}
        </n-button>
    </n-space>
    <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" :flex-height="undefined" />
</template>

<style lang="scss" scoped></style>
