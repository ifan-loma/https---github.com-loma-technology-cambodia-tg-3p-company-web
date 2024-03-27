<script lang="tsx" setup>
    import { queryAgentOverflowGetAll } from '@/api';
    import { TheIcon } from '@/components/custom';
    import { useClipboard, useList } from '@/hooks';
    import { getToday } from '@/utils';
    import { NButton, NRadio, NSpace, NTag, type DataTableColumns } from 'naive-ui';
    const { t } = useI18n();
    const { copy } = useClipboard();

    interface paramsType {
        pageNum: number;
        pageSize: number;
        applicationTimeFrom: string;
        applicationTimeTo: string;
        firstTrialCompletionTimeFrom: string;
        firstTrialCompletionTimeTo: string;
        agentId: string;
        orderNumber: string;
        auditLevel: string;
        overflowStatus: string;
        applicant: string;
        firstInstancePeople: string;
        isLocked: string;
        overFlowAccount: string;
    }

    const appplyTime = ref([getToday().startTime, getToday().endTime]);

    const firstTrialCompletionTime = ref([getToday().startTime, getToday().endTime]);

    const params = ref<paramsType>({
        pageNum: 1,
        pageSize: 20,
        applicationTimeFrom: getToday().startTime, //申请开始时间
        applicationTimeTo: getToday().endTime, //申请结束时间
        firstTrialCompletionTimeFrom: getToday().startTime, //一审完成开始时间
        firstTrialCompletionTimeTo: getToday().endTime, //一审完成结束时间
        agentId: '', //代理账号
        orderNumber: '', //审核单号
        auditLevel: '', //审核操作
        overflowStatus: '', //审核状态
        applicant: '', //申请人
        firstInstancePeople: '', //一审人
        isLocked: '', //锁单状态
        overFlowAccount: '', //溢出账号
    });

    const { tableLoading, searchLoading, resetLoading, pagination, handleQuery, handleReset, dataList } = useList<
        paramsType,
        Request_API.operationLogResult
    >({
        params,
        queryMethod: queryAgentOverflowGetAll,
    });

    console.log(dataList);
    const createColumns = (): DataTableColumns<Request_API.operationLogResult> => {
        return [
            {
                title: t('锁单'),
                key: 'lockStatus',
                align: 'center',
                width: 80,
                fixed: 'left',
                render(row: any) {
                    return <NRadio v-model:value={row.suodan}></NRadio>;
                },
            },
            {
                title: t('操作'),
                key: 'operationPageName',
                align: 'center',
                fixed: 'left',
                width: 120,
                render() {
                    return (
                        <NSpace vertical justify="center">
                            <NTag type="info" bordered={false} size="small">
                                {t('一审通过')}
                            </NTag>
                        </NSpace>
                    );
                },
            },
            {
                title: t('审核单号'),
                key: 'order',
                align: 'center',
            },
            {
                title: t('申请代理'),
                key: 'applyAgency',
                align: 'center',
                render(rowData: any) {
                    return (
                        <div class="flex">
                            <div class="flex-1 f-c-c">{rowData.applyAgency}</div>
                            <n-button quaternary circle type="info" onClick={() => copy(rowData.applyAgency)}>
                                {{
                                    icon: () => <TheIcon icon="ant-design:copy-outlined" size={20}></TheIcon>,
                                }}
                            </n-button>
                        </div>
                    );
                },
            },
            {
                title: t('溢出账号'),
                key: 'overflowAccount',
                align: 'center',
                render(rowData: any) {
                    return (
                        <div class="flex">
                            <div class="flex-1 f-c-c">{rowData.overflowAccount}</div>
                            <n-button quaternary circle type="info" onClick={() => copy(rowData.overflowAccount)}>
                                {{
                                    icon: () => <TheIcon icon="ant-design:copy-outlined" size={20}></TheIcon>,
                                }}
                            </n-button>
                        </div>
                    );
                },
            },
            {
                title: t('申请时间'),
                key: 'operationTime',
                align: 'center',
                sortOrder: false,
                sorter: 'default',
                width: '170px',
            },
            {
                title: t('申请信息'),
                key: 'operationBefore',
                align: 'center',
            },
            {
                title: t('审核状态'),
                key: 'operationAfter',
                align: 'center',
                render() {
                    return (
                        <NSpace vertical justify="center">
                            <NTag type="success" bordered={false} size="small">
                                {t('审核通过')}
                            </NTag>
                        </NSpace>
                    );
                },
            },
            {
                title: () => {
                    return (
                        <NSpace vertical justify="center">
                            <NButton text text-color="black">
                                {t('一审审核人')}
                            </NButton>
                            <NButton text text-color="black">
                                {t('一审完成时间')}
                            </NButton>
                        </NSpace>
                    );
                },
                key: 'remark',
                align: 'center',
                width: '200px',
                render(rowData: any) {
                    return (
                        <NSpace vertical justify="center">
                            <NButton text text-color="black">
                                {rowData.userName}
                            </NButton>
                            <NButton text text-color="black">
                                {rowData.time}
                            </NButton>
                        </NSpace>
                    );
                },
            },
        ];
    };

    const columns = createColumns();

    //重置搜索表单数据
    const resetFormData = () => {
        handleReset();
        firstTrialCompletionTime.value = [getToday().startTime, getToday().endTime];
        appplyTime.value = [getToday().startTime, getToday().endTime];
    };

    //审核操作
    const REVIEWOPERATION = ref([
        {
            label: t('全部'),
            value: '',
        },
        {
            label: t('一审审核（待处理）'),
            value: '0',
        },
        {
            label: t('一审审核（处理中）'),
            value: '1',
        },
        {
            label: t('结单查看'),
            value: '2',
        },
    ]);

    //审核状态
    const REVIEWSTATUS = ref([
        {
            label: t('全部'),
            value: '',
        },
        {
            label: t('审核处理'),
            value: '0',
        },
        {
            label: t('审核通过'),
            value: '1',
        },
        {
            label: t('一审拒绝'),
            value: '2',
        },
    ]);

    //锁单状态
    const LOCKSTATE = ref([
        {
            label: t('全部'),
            value: '',
        },
        {
            label: t('锁定'),
            value: '0',
        },
        {
            label: t('未锁定'),
            value: '1',
        },
    ]);
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('代理账号')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.agentId" :placeholder="$t('代理账号')" />
            </n-form-item>
            <n-form-item :label="$t('审核单号')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.orderNumber" :placeholder="$t('审核单号')" clearable />
            </n-form-item>
            <n-form-item :label="$t('申请人')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.applicant" :placeholder="$t('申请人')" clearable />
            </n-form-item>
            <n-form-item :label="$t('一审人')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.firstInstancePeople" :placeholder="$t('一审人')" clearable />
            </n-form-item>
            <n-form-item :label="$t('溢出账号')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.overFlowAccount" :placeholder="$t('溢出账号')" clearable />
            </n-form-item>
            <n-form-item :label="$t('审核操作')" label-placement="left" :show-feedback="false">
                <n-select v-model:value="params.auditLevel" :options="REVIEWOPERATION" clearable class="min-w-180" />
            </n-form-item>
            <n-form-item :label="$t('审核状态')" label-placement="left" :show-feedback="false">
                <n-select v-model:value="params.overflowStatus" :options="REVIEWSTATUS" class="min-w-180" clearable />
            </n-form-item>

            <n-form-item :label="$t('锁单状态')" label-placement="left" :show-feedback="false">
                <n-select v-model:value="params.isLocked" :options="LOCKSTATE" class="w-180" />
            </n-form-item>

            <n-form-item :label="$t('申请时间')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="appplyTime"
                    type="datetimerange"
                    :start-placeholder="$t('开始时间')"
                    :end-placeholder="$t('结束时间')"
                    :default-time="['00:00:00', '23:59:59']"
                    clearable />
            </n-form-item>
            <n-form-item :label="$t('一审完成时间')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="firstTrialCompletionTime"
                    type="datetimerange"
                    :default-time="['00:00:00', '23:59:59']"
                    :start-placeholder="$t('开始时间')"
                    :end-placeholder="$t('结束时间')"
                    clearable />
            </n-form-item>
            <n-button type="primary" @click="handleQuery" :loading="searchLoading">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('查询') }}
            </n-button>
            <n-button @click="resetFormData" type="warning" :loading="resetLoading">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('重置') }}
            </n-button>
        </n-space>
        <CustomdataTable :pagination="pagination" :single-line="false" :loading="tableLoading" :columns="columns" :data="dataList" :remote="true" />
    </CommonPage>
</template>
