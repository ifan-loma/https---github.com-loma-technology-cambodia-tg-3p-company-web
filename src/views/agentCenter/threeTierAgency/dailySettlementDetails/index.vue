<script lang="tsx" setup>
    import { queryDailySettlementDetails } from '@/api';
    import { useList } from '@/hooks';
    import { DataTableColumns, NSpace } from 'naive-ui';
    import { useRoute } from 'vue-router';

    const { t } = useI18n();
    const { query } = useRoute();

    interface paramType {
        agentId: string;
        startDate: string;
        endDate: string;
    }

    interface resDataType {}

    const params = ref<paramType>({
        agentId: query.agentId as string,
        startDate: '',
        endDate: '',
    });

    const { range, tableLoading, pagination, handleupdateRange, dataList } = useList<paramType, resDataType>({
        params,
        queryMethod: queryDailySettlementDetails,
        rangeOptions: ['startDate', 'endDate'],
    });

    const createColumns = (): DataTableColumns<Request_API.operationLogResult> => {
        return [
            {
                title: t('统计时段'),
                key: 'operationPageName',
                align: 'center',
            },
            {
                title: t('团队新增玩家数'),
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
                title: t('团队业绩（流水）'),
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
            <n-form-item :label="$t('统计时段')" label-placement="left" :show-feedback="false">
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
