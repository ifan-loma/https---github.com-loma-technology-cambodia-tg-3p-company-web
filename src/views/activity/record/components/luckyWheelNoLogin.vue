<script lang="tsx" setup>
    import { postactivityRecordsList } from '@/api';
    import { useList } from '@/hooks';
    import { NButton, NSpace, type DataTableColumns } from 'naive-ui';

    const { t } = useI18n();

    const params = ref({
        pageNum: 1,
        pageSize: 20,
        activeType: 9,
        memberAccount: '',
        awardMatter: '',
        startDate: '',
        endDate: '',
    });

    const { range, dataList, tableLoading, searchLoading, resetLoading, pagination, handleQuery, handleReset, handleupdateRange } = useList({
        params,
        queryMethod: postactivityRecordsList,
        rangeOptions: ['startDate', 'endDate'],
    });

    const columns: DataTableColumns = [
        {
            title: t('member_id'),
            key: 'memberId',
            align: 'center',
        },
        {
            title: t('member_account'),
            key: 'memberAccount',
            align: 'center',
        },
        {
            title: t('amount'),
            key: 'awardAmount',
            align: 'center',
        },
        {
            title: t('lottery_time'),
            key: 'date',
            align: 'center',
        },
        {
            title: t('prize_type'),
            key: 'awardMatter',
            align: 'center',
        },
    ];
</script>

<template>
    <n-space inline class="mb-10">
        <n-form-item label-placement="left" :show-feedback="false" :label="$t('member_account')">
            <CustomInput v-model:value="params.memberAccount" />
        </n-form-item>
        <n-form-item label-placement="left" :show-feedback="false" :label="$t('prize_type')">
            <CustomInput v-model:value="params.awardMatter" />
        </n-form-item>
        <n-form-item :label="$t('lottery_time')" label-placement="left" :show-feedback="false">
            <n-date-picker
                v-model:value="range"
                type="datetimerange"
                :default-time="['00:00:00', '23:59:59']"
                :start-placeholder="$t('start_date')"
                :end-placeholder="$t('end_date')"
                @update:formatted-value="handleupdateRange" />
        </n-form-item>
        <n-button type="success" @click="handleQuery" :loading="searchLoading">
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
