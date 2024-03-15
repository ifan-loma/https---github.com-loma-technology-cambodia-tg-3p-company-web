<script lang="tsx" setup>
    import { type DataTableColumns, NButton, NSpace } from 'naive-ui';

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
            title: t('会员账号'),
            key: 'memberAccount',
            align: 'center',
            width: 200,
        },
        {
            title: t('抽奖时间'),
            key: 'date',
            align: 'center',
            width: 200,
        },
        {
            title: t('奖品类型'),
            key: 'awardMatter',
            align: 'center',
            width: 200,
        },
        {
            title: t('金额'),
            key: 'awardAmount',
            align: 'center',
            width: 400,
        },
    ];
</script>

<template>
    <n-space inline class="my-15">
        <n-form-item label-placement="left" :show-feedback="false" :label="$t('会员账号')">
            <CustomInput v-model:value="params.memberAccount" />
        </n-form-item>
        <n-form-item label-placement="left" :show-feedback="false" :label="$t('奖品类型')">
            <CustomInput v-model:value="params.awardMatter" />
        </n-form-item>
        <n-form-item :label="$t('更新时间')" label-placement="left" :show-feedback="false">
            <n-date-picker
                v-model:value="range"
                type="daterange"
                :start-placeholder="$t('开始日期')"
                :end-placeholder="$t('结束日期')"
                @update:formatted-value="handleupdateRangeWithoutTime" />
        </n-form-item>
        <n-button class="mr-2" color="#149f63" @click="handleQuery" :loading="searchLoading">
            <template #icon>
                <TheIcon icon="ant-design:search-outlined" :size="16" />
            </template>
            {{ $t('查询') }}
        </n-button>
        <n-button @click="handleReset" color="#ef9f1d" :loading="resetLoading">
            <template #icon>
                <TheIcon icon="ant-design:reload-outlined" :size="16" />
            </template>
            {{ $t('重置') }}
        </n-button>
    </n-space>
    <CustomdataTable
        fixedWidth
        :pagination="pagination"
        :single-line="false"
        :loading="tableLoading"
        :columns="columns"
        :data="dataList"
        :flex-height="undefined"
        :remote="true" />
</template>

<style lang="scss" scoped></style>
