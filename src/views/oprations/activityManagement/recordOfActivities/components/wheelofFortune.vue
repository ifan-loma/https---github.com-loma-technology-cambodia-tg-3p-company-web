<script lang="tsx" setup>
    import { type DataTableColumns, NTag, NButton, NSwitch, NSpace } from 'naive-ui';

    import { postfindWhiteListIps, deleteIp } from '@/api';
    import { useList } from '@/hooks';

    const { t } = useI18n();

    const params = ref<Request_API.ipParams>({
        pageNum: 1,
        pageSize: 20,
        filterType: 1,
        filterName: '',
        startTime: '',
        endTime: '',
    });

    const ipType = [
        {
            label: t('白名单IP'),
            value: 1,
        },
        {
            label: t('最后操作人'),
            value: 2,
        },
    ];

    const {
        range,
        dataList,
        tableLoading,
        searchLoading,
        resetLoading,
        pagination,
        curItemdetail,
        handleMap,
        handleQuery,
        handleReset,
        handleupdateRange,
    } = useList<Request_API.ipParams, Request_API.ipBlacklistResult>({
        params,
        queryMethod: postfindWhiteListIps,
        handleOptions: [
            {
                event: 'delete',
                asyncFunction: deleteIp,
                text: '确定解除IP白名单',
                successText: '操作成功',
            },
        ],
        rangeOptions: ['startTime', 'endTime'],
    });

    const columns: DataTableColumns<Request_API.ipBlacklistResult> = [
        {
            title: t('会员账号'),
            key: 'ip',
            align: 'center',
            width: 200,
        },
        {
            title: t('抽奖时间'),
            key: 'updatedTime',
            align: 'center',
            width: 200,
        },
        {
            title: t('奖品类型'),
            key: 'updatedBy',
            align: 'center',
            width: 200,
            render(row) {
                return row.updatedBy === null ? row.createdBy : row.updatedBy;
            },
        },
        {
            title: t('金额'),
            key: 'remark',
            align: 'center',
            width: 400,
            ellipsis: {
                tooltip: true,
            },
        },
    ];
</script>

<template>
    <n-space inline class="my-15">
        <n-form-item label-placement="left" :show-feedback="false" :label="$t('会员账号')">
            <CustomInput v-model:value="params.filterName" />
        </n-form-item>
        <n-form-item label-placement="left" :show-feedback="false" :label="$t('奖品类型')">
            <CustomInput v-model:value="params.filterName" />
        </n-form-item>
        <n-form-item :label="$t('更新时间')" label-placement="left" :show-feedback="false">
            <n-date-picker
                v-model:value="range"
                type="daterange"
                :start-placeholder="$t('开始日期')"
                :end-placeholder="$t('结束日期')"
                @update:formatted-value="handleupdateRange" />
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
        :flex-height="undfined"
        :remote="true" />
</template>

<style lang="scss" scoped></style>
