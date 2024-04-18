<!--
 * @Author: your name
 * @Date: 2024-03-07 10:19:48
 * @LastEditors: your name
 * @LastEditTime: 2024-03-13 09:12:57
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\agentCenter\unlimitedAgents\RecordOfAgencyTransfers\index.vue
-->
<script lang="tsx" setup>
    import { postgetAgentAccountChangesStatement, getExportAgentAccountChangesStatement } from '@/api';
    import { TheIcon } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import { DataTableColumns, NSpace } from 'naive-ui';
    import { getToday } from '@/utils';

    const { t } = useI18n();

    const params = ref<Request_API.GetAgentAccountChangesStatementParams>({
        pageNum: 1,
        pageSize: 20,
        agentAccount: '',
        startDate: getToday().startDate,
        endDate: getToday().endDate,
        accountChangeType: null,
    });

    const {
        dataList,
        range,
        tableLoading,
        handleReset,
        pagination,
        searchLoading,
        handleQuery,
        resetLoading,
        handleupdateRange,
        exportLoading,
        Export,
    } = useList<Request_API.GetAgentAccountChangesStatementParams, Request_API.GetAgentAccountChangesStatementRes>({
        params,
        queryMethod: postgetAgentAccountChangesStatement,
        exportMethod: getExportAgentAccountChangesStatement,
        rangeOptions: ['startDate', 'endDate'],
    });
    const accountChangeTypeList = [
        { value: 0, label: t('取款') },
        { value: 1, label: t('佣金扣回') },
        { value: 2, label: t('转账') },
        { value: 3, label: t('佣金发放') },
    ];

    const columns: DataTableColumns<Request_API.GetAgentAccountChangesStatementRes> = [
        {
            title: t('代理账号 '),
            key: 'agentAccount',
            align: 'center',
            width: 200,
            fixed: 'left',
        },
        {
            title: t('上级代理'),
            key: 'superior',
            align: 'center',
            width: 200,
        },
        {
            title: t('代理层级'),
            key: 'agentLevel',
            align: 'center',
            width: 200,
        },
        {
            title: t('订单号'),
            key: 'orderNo',
            align: 'center',
            width: 200,
        },
        {
            title: t('佣金账变类型/押金账变类型'),
            key: 'accountChangeType',
            align: 'center',
            width: 250,
            render(row: any) {
                return accountChangeTypeList.find(r => r.value == row.accountChangeType)?.label;
            },
        },
        {
            title: t('账变前金额'),
            key: 'originAmount',
            align: 'center',
            width: 200,
        },
        {
            title: t('账变金额'),
            key: 'updateAmount',
            align: 'center',
            width: 200,
        },
        {
            title: t('账变后金额'),
            key: 'updatedAmount',
            align: 'center',
            width: 200,
        },
        {
            title: t('账变时间'),
            key: 'operationTime',
            align: 'center',
            width: 200,
        },
        {
            title: t('操作人'),
            key: 'operator',
            align: 'center',
            width: 200,
        },
        {
            title: t('操作时间'),
            key: 'approvalTime',
            align: 'center',
            width: 200,
        },
        {
            title: t('备注'),
            key: 'remark',
            align: 'center',
            width: 150,
            fixed: 'right',
            ellipsis: {
                tooltip: true,
            },
        },
    ];

    const _handleReset = () => {
        handleReset;
        initRange();
    };

    const initRange = () => {
        range.value = [getToday().startTime, getToday().endTime];
    };

    initRange();
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('代理账号')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.agentAccount" :placeholder="$t('请输入代理账号')" />
            </n-form-item>
            <n-form-item :label="$t('账号类型')" label-placement="left" :show-feedback="false">
                <n-select
                    :placeholder="$t('请选择账号类型')"
                    v-model:value="params.accountChangeType"
                    :options="accountChangeTypeList"
                    class="w-160" />
            </n-form-item>
            <n-form-item :label="$t('账变时间')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="daterange"
                    :start-placeholder="$t('开始日期')"
                    :end-placeholder="$t('结束日期')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <n-button type="primary" @click="handleQuery" :loading="searchLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('查询') }}
            </n-button>
            <n-button @click="_handleReset" type="warning" :loading="resetLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('重置') }}
            </n-button>
            <n-button type="default" :loading="exportLoading" @click="Export" v-auth="'export'">
                <template #icon>
                    <TheIcon icon="ant-design:export-outlined" />
                </template>
                {{ $t('导出') }}
            </n-button>
        </n-space>
        <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
