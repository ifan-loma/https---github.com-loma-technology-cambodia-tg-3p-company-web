<script lang="tsx" setup>
    import { queryOperationLogExport, queryOperationLogList } from '@/api';
    import { useList } from '@/hooks';
    import { getToday } from '@/utils';
    import { NButton, type DataTableColumns } from 'naive-ui';
    defineOptions({
        name: 'operationLog',
    });

    const { t } = useI18n();

    const params = ref({
        pageNum: 1,
        pageSize: 20,
        userName: '', //User account(Company account, merchant account, agent account, member account), 用户账号（总控账号、商户账号、代理账号、会员账号）
        userType: 2, //1:backend(总控), 2.merchant(商户), 6:agent (代理), 7:member (会员)
        ip: '', //IP 地址 - Ip address
        startDateTime: getToday().startDate,
        endDateTime: getToday().endDate,
    });

    const userTypeOptions = [
        {
            label: t('merchant'),
            value: 2,
        },
        {
            label: t('agent'),
            value: 6,
        },
        {
            label: t('member'),
            value: 7,
        },
    ];

    const USERTYPE = {
        2: t('merchant'),
        6: t('agent'),
        7: t('member'),
    };

    const OPERATIONTYPE = {
        1: t('add'),
        2: t('edit'),
        3: t('delete'),
        4: t('query'),
    };

    const STATUS = {
        0: t('Failed_to_operate'),
        1: t('operation_successful'),
    };

    const {
        range,
        dataList,
        tableLoading,
        exportLoading,
        searchLoading,
        resetLoading,
        pagination,
        handleQuery,
        handleupdateRange,
        handleReset,
        handleExporttable,
        getData,
    } = useList({
        params,
        queryMethod: queryOperationLogList,
        rangeOptions: ['startDateTime', 'endDateTime'],
        exportMethod: queryOperationLogExport,
    });

    const columns: DataTableColumns<Request_API.operationLogResult> = [
        {
            title: 'IP',
            key: 'operateIp',
            align: 'center',
            width: 160,
        },
        {
            title: t('Operator'),
            key: 'updatedBy',
            align: 'center',
            width: 140,
        },
        {
            title: t('Operator_Type'),
            key: 'userType',
            align: 'center',
            width: 140,
            render(row: any) {
                return USERTYPE[row.userType];
            },
        },
        {
            title: t('operation_type'),
            key: 'operationType',
            align: 'center',
            width: 140,
            render(row) {
                return OPERATIONTYPE[row.operationType];
            },
        },
        {
            title: t('Operational_Status'),
            key: 'status',
            align: 'center',
            width: 150,
            render(row: any) {
                return (
                    <NButton text type={row.status.toString() === '0' ? 'error' : 'success'} class="cursor-text">
                        {{ default: () => STATUS[row.status] }}
                    </NButton>
                );
            },
        },
        {
            title: t('Operation_Page_Name'),
            key: 'operationPageName',
            align: 'center',
            minWidth: 200,
            maxWidth: 300,
            resizable: true,
            ellipsis: {
                tooltip: true,
            },
        },
        {
            title: t('Operation_Description'),
            key: 'operateDescription',
            align: 'center',
            minWidth: 200,
            maxWidth: 300,
            resizable: true,
            ellipsis: {
                tooltip: true,
            },
        },
        {
            title: t('before_operation'),
            key: 'operationBefore',
            align: 'center',
            minWidth: 200,
            maxWidth: 300,
            resizable: true,
            ellipsis: {
                tooltip: true,
            },
        },
        {
            title: t('after_operation'),
            key: 'operationAfter',
            align: 'center',
            minWidth: 200,
            maxWidth: 300,
            resizable: true,
            ellipsis: {
                tooltip: true,
            },
        },
        {
            title: t('operation_time'),
            key: 'operationTime',
            align: 'center',
            width: 180,
        },
    ];

    //重置恢复初始化
    const _handleReset = () => {
        handleReset();
        range.value = [getToday().startTime, getToday().endTime];
        params.value.startDateTime = getToday().startDate;
        params.value.endDateTime = getToday().endDate;
        dateType.value = 1;
    };

    //更修日期查询
    const dateType = ref(1);
    const setDataTime = (timeData: any, timestampData: any, type: number) => {
        dateType.value = type;
        params.value.startDateTime = timeData[0];
        params.value.endDateTime = timeData[1];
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
    <CommonPage>
        <n-space inline class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('Operator')">
                <CustomInput class="w-180" v-model:value="params.userName" :placeholder="$t('Operator')" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('Operator_Type')">
                <n-select v-model:value="params.userType" :options="userTypeOptions" class="w-160" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="'IP' + $t('address')">
                <CustomInput class="w-180" v-model:value="params.ip" :placeholder="'IP' + $t('address')" />
            </n-form-item>
            <n-form-item :label="$t('operation_time')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="datetimerange"
                    :default-time="['00:00:00', '23:59:59']"
                    :start-placeholder="$t('start_date')"
                    :end-placeholder="$t('end_date')"
                    @update:formatted-value="_handleupdateRange" />
            </n-form-item>
            <n-button type="success" @click="handleQuery" :loading="searchLoading" v-auth="'operationLog:query'">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('query') }}
            </n-button>
            <n-button @click="_handleReset" type="warning" :loading="resetLoading" v-auth="'operationLog:query'">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('reset') }}
            </n-button>
        </n-space>
        <n-space justify="space-between" class="mb-2">
            <CustomDate @setDataTime="setDataTime" :dataType="dateType" />
            <n-button type="primary" :loading="exportLoading" @click="handleExporttable($t('Operating_log'))">
                <template #icon>
                    <TheIcon icon="ant-design:export-outlined" :size="16" />
                </template>
                {{ $t('export') }}
            </n-button>
        </n-space>
        <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" />
    </CommonPage>
</template>

<style scoped lang="scss">
    :deep(a:hover) {
        text-decoration: underline !important;
    }
</style>
