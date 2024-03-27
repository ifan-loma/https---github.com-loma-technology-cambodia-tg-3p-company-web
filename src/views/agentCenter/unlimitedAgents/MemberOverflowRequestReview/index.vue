<script lang="tsx" setup>
    import { TheIcon } from '@/components/custom';
    import { useClipboard, useList } from '@/hooks';
    import { getToday } from '@/utils';
    import { NButton, NRadio, NSpace, NTag, type DataTableColumns } from 'naive-ui';
    const { t } = useI18n();
    const { copy } = useClipboard();

    interface paramsType {
        applicationStartTime: string;
        applicationEndTime: string;
        firstTrialCompletionStartTime: string;
        firstTrialCompletionEndTime: string;
        proxyAccount: string;
        reviewNumber: string;
        reviewOperation: string;
        reviewStatus: string;
        applicant: string;
        firstinstance: string;
        lockState: string;
        OverflowAccount: string;
    }
    const params = ref<paramsType>({
        applicationStartTime: '', //申请开始时间
        applicationEndTime: '', //申请结算时间
        firstTrialCompletionStartTime: '', //一审完成开始时间
        firstTrialCompletionEndTime: '', //一审完成结束时间
        proxyAccount: '', //代理账号
        reviewNumber: '', //审核单号
        reviewOperation: '', //审核操作
        reviewStatus: '', //审核状态
        applicant: '', //申请人
        firstinstance: '', //一审人
        lockState: '', //锁单状态
        OverflowAccount: '', //溢出账号
    });
    const dataType = ref('today');
    const firstTrialCompletionTime = ref(null);

    const { range, tableLoading, searchLoading, resetLoading, pagination, handleQuery, handleupdateRange, handleReset, rowKey } = useList<
        paramsType,
        Request_API.operationLogResult
    >({
        params,
        queryMethod: () => {},
        rangeOptions: ['applicationStartTime', 'applicationEndTime'],
    });

    const checkedrowkeys = ref<Array<number>>([]);

    const dataList = [
        {
            userName: 'admin',
            time: '2024-01-12 12:25:06',
            applyAgency: '31242348237489',
            overflowAccount: '165456456512',
        },
    ];

    const createColumns = (): DataTableColumns<Request_API.operationLogResult> => {
        return [
            {
                title: t('锁单'),
                key: 'lockStatus',
                align: 'center',
                width: 60,
                render(row: any) {
                    return <NRadio v-model:value={row.suodan}></NRadio>;
                },
            },
            {
                title: t('操作'),
                key: 'operationPageName',
                align: 'center',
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
                key: 'operationType',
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

    const _handleReset = () => {
        handleReset;
        initRange();
        dataType.value = 'today';
    };

    const initRange = () => {
        range.value = [getToday().startTime, getToday().endTime];
    };

    //审核操作
    const REVIEWOPERATION = ref([
        {
            label: '全部',
            value: '',
        },
        {
            label: '一审审核',
            value: '1',
        },
    ]);

    //审核状态
    const REVIEWSTATUS = ref([
        {
            label: '全部',
            value: '',
        },
    ]);

    //锁单状态
    const LOCKSTATE = ref([
        {
            label: '全部',
            value: '',
        },
    ]);

    initRange();
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('代理账号')" label-placement="left" :show-feedback="false">
                <n-input v-model:vlaue="params.proxyAccount" :placeholder="$t('请输入代理账号')" />
            </n-form-item>
            <n-form-item :label="$t('审核单号')" label-placement="left" :show-feedback="false">
                <n-input v-model:vlaue="params.reviewNumber" :placeholder="$t('请输入审核单号')" />
            </n-form-item>
            <n-form-item :label="$t('审核操作')" label-placement="left" :show-feedback="false">
                <n-select :placeholder="$t('请选择审核操作')" v-model:value="params.reviewOperation" :options="REVIEWOPERATION" class="w-140" />
            </n-form-item>
            <n-form-item :label="$t('审核状态')" label-placement="left" :show-feedback="false">
                <n-select :placeholder="$t('请选择审核状态')" v-model:value="params.reviewStatus" :options="REVIEWSTATUS" class="w-140" />
            </n-form-item>
            <n-form-item :label="$t('申请人')" label-placement="left" :show-feedback="false">
                <n-input v-model:vlaue="params.applicant" :placeholder="$t('请输入申请人')" class="!w-140" />
            </n-form-item>
            <n-form-item :label="$t('一审人')" label-placement="left" :show-feedback="false">
                <n-input v-model:vlaue="params.firstinstance" :placeholder="$t('请输入一审人')" />
            </n-form-item>
            <n-form-item :label="$t('锁单状态')" label-placement="left" :show-feedback="false">
                <n-select :placeholder="$t('请选择锁单状态')" v-model:value="params.lockState" :options="LOCKSTATE" class="w-140" />
            </n-form-item>
            <n-form-item :label="$t('溢出账号')" label-placement="left" :show-feedback="false">
                <n-input v-model:vlaue="params.OverflowAccount" :placeholder="$t('请输入溢出账号')" />
            </n-form-item>
            <n-form-item :label="$t('申请时间')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="datetimerange"
                    :start-placeholder="$t('开始时间')"
                    :end-placeholder="$t('结束时间')"
                    class="w-360"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <n-form-item :label="$t('一审完成时间')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="firstTrialCompletionTime"
                    type="datetimerange"
                    class="w-360"
                    :start-placeholder="$t('开始时间')"
                    :end-placeholder="$t('结束时间')" />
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
        </n-space>
        <CustomdataTable
            v-model:checked-row-keys="checkedrowkeys"
            :rowKey="rowKey"
            :pagination="pagination"
            :single-line="false"
            :loading="tableLoading"
            :columns="columns"
            :data="dataList"
            :remote="true" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
