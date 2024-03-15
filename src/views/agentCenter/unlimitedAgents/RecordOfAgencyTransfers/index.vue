<!--
 * @Author: your name
 * @Date: 2024-03-07 10:19:48
 * @LastEditors: your name
 * @LastEditTime: 2024-03-13 09:12:57
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\agentCenter\unlimitedAgents\RecordOfAgencyTransfers\index.vue
-->
<script lang="tsx" setup>
    import { postOperationLogs } from '@/api';
    import { TheIcon } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import { DataTableColumns, NSpace, NSwitch } from 'naive-ui';

    const { t } = useI18n();

    const params = ref<Request_API.operationLogParams>({
        pageNum: 1,
        pageSize: 20,
        userId: '',
        address: '', //地址
        protocol: '', //协议
        operationStartDate: '',
        operationEndDate: '',
    });

    const { tableLoading, handleReset, pagination, searchLoading, handleQuery, resetLoading, exportLoading, handleExporttable } = useList<
        Request_API.operationLogParams,
        Request_API.operationLogResult
    >({
        params,
        queryMethod: postOperationLogs,
        rangeOptions: ['operationStartDate', 'operationEndDate'],
    });

    const dataList = ref([
        {
            operationPageName: '34324',
            operationType: '23423',
            status: true,
        },
    ]);

    const createColumns = (): DataTableColumns<Request_API.operationLogResult> => {
        return [
            {
                title: t('订单号'),
                key: 'key',
                align: 'center',
            },
            {
                title: t('代理账号 '),
                key: 'operationType',
                align: 'center',
            },
            {
                title: t('上级代理'),
                key: 'operationDescription',
                align: 'center',
            },
            {
                title: t('交易金额'),
                key: 'operated',
                align: 'center',
                sortOrder: false,
                sorter: 'default',
            },
            {
                title: t('账号类型'),
                key: 'operationTime',
                align: 'center',
            },
            {
                title: t('对方账号'),
                key: 'operationBefore',
                align: 'center',
            },
            {
                title: t('交易时间'),
                key: 'operationBefore',
                align: 'center',
            },
            {
                title: t('交易备注'),
                key: 'status',
                align: 'center',
            },
        ];
    };

    const columns = createColumns();

    const _handleReset = () => {
        handleReset;
        initRange();
        dataType.value = 'today';
    };

    const initRange = () => {
        range.value = [getToday().startTime, getToday().endTime];
    };

    initRange();

    const protocolList = [];
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('订单号')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.address" :placeholder="$t('请输入订单号')" />
            </n-form-item>
            <n-form-item :label="$t('代理账号')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.userId" :placeholder="$t('请输入代理账号')" />
            </n-form-item>
            <n-form-item :label="$t('账号类型')" label-placement="left" :show-feedback="false">
                <n-select :placeholder="$t('请选择账号类型')" v-model:value="params.protocol" :options="protocolList" class="w-160" />
            </n-form-item>
            <n-button type="primary" @click="handleQuery" :loading="searchLoading">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('查询') }}
            </n-button>
            <n-button @click="_handleReset" type="warning" :loading="resetLoading">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('重置') }}
            </n-button>
            <n-button type="default" :loading="exportLoading" @click="handleExporttable($t('线上提款账号.xlsx'))">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" />
                </template>
                {{ $t('导出') }}
            </n-button>
        </n-space>
        <CustomdataTable
            fixedWidth
            :pagination="pagination"
            :single-line="false"
            :loading="tableLoading"
            :columns="columns"
            :data="dataList"
            :remote="true" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
