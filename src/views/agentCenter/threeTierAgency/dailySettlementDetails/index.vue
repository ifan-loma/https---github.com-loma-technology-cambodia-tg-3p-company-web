<script lang="tsx" setup>
    import { postOperationLogs } from '@/api';
    import { useList } from '@/hooks';
    import { DataTableColumns, NSpace } from 'naive-ui';

    const { t } = useI18n();

    const params = ref<Request_API.operationLogParams>({
        pageNum: 1,
        pageSize: 20,
        userId: '',
        operationStartDate: '',
        operationEndDate: '',
    });

    const { range, tableLoading, pagination, handleupdateRange } = useList<Request_API.operationLogParams, Request_API.operationLogResult>({
        params,
        queryMethod: postOperationLogs,
        rangeOptions: ['operationStartDate', 'operationEndDate'],
    });

    const dataList = ref([
        {
            operationPageName: '34324',
            operationType: '23423',
        },
    ]);

    const createColumns = (): DataTableColumns<Request_API.operationLogResult> => {
        return [
            {
                title: t('统计时段'),
                key: 'operationPageName',
                align: 'center',
            },
            {
                title: t('团队新增玩家数 '),
                key: 'operationType',
                align: 'center',
            },
            {
                title: t('活跃玩家数'),
                key: 'operationDescription',
                align: 'center',
            },
            {
                title: t('团队充值'),
                key: 'operated',
                align: 'center',
            },
            {
                title: t('团队提款'),
                key: 'operationTime',
                align: 'center',
            },
            {
                title: t('团队业绩（流水'),
                key: 'operationBefore',
                align: 'center',
            },
        ];
    };
    const columns = createColumns();
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('创建日期')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="daterange"
                    :start-placeholder="$t('开始日期')"
                    :end-placeholder="$t('结束日期')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>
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
