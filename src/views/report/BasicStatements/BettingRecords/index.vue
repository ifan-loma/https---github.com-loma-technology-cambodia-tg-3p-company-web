<script lang="tsx" setup>
    import { postBetRecordPage, exportBetRecordReportExport } from '@/api';
    import { useList } from '@/hooks';
    import { type DataTableColumns } from 'naive-ui';

    const { t } = useI18n();

    const params = ref<any>({
        pageNum: 1,
        pageSize: 20,
        memberName: '',
        memberNameThird: '',
        betNo: '',
        venueCode: 'AG',
        gameCategoryId: null,
        gameId: null,
        betOrderStatus: null,
        searchDateType: null,
        dateStart: '',
        dateEnd: '',
    });

    const timeList = ['全部', '百家乐', '龙虎', '牛牛'].map(v => ({
        label: v,
        value: v,
    }));

    const {
        range,
        dataList,
        tableLoading,
        searchLoading,
        resetLoading,
        total,
        pagination,
        exportLoading,
        handleQuery,
        handleupdateRange,
        handleReset,
        handleExporttable,
    } = useList<Request_API.operationLogParams, Request_API.operationLogResult>({
        params,
        queryMethod: postBetRecordPage,
        rangeOptions: ['dateStart', 'dateEnd'],
        totalKey: 'gameBetStatisticsVo',
        exportMethod: exportBetRecordReportExport,
    });

    const columns: DataTableColumns<Request_API.operationLogResult> = [
        {
            title: '会员账号',
            key: 'memberId',
            align: 'center',
        },
        {
            title: '手机号',
            key: 'memberPhone',
            align: 'center',
        },
        {
            title: '第三方会员账号',
            key: 'memberIdThird',
            align: 'center',
        },
        {
            title: '注单号',
            key: 'betNo',
            align: 'center',
        },
        {
            title: '游戏',
            key: 'gameId',
            align: 'center',
        },
        {
            title: '下注内容',
            key: 'betContent',
            align: 'center',
        },
        {
            title: '下注金额',
            key: 'betAmount',
            align: 'center',
        },
        {
            title: '有效下注',
            key: 'effectiveBetAmount',
            align: 'center',
        },
        {
            title: '输赢',
            key: 'lossWinAmount',
            align: 'center',
        },
        {
            title: '状态',
            key: 'betOrderStatus',
            align: 'center',
        },
        {
            title: '下注时间',
            key: 'betDate',
            align: 'center',
        },
        {
            title: '结算时间',
            key: 'settleDate',
            align: 'center',
        },
    ];

    const summary = () => {
        return [
            {
                memberId: { value: [h('span', t('total_'))] },
                memberPhone: { value: h('span', total.value.memberPhone) },
                memberIdThird: { value: h('span', total.value.memberIdThird) },
                betNo: { value: h('span', total.value.betNo) },
                gameId: { value: h('span', total.value.gameId) },
                betContent: { value: h('span', total.value.betContent) },
                betAmount: { value: h('span', total.value.betAmount) },
                effectiveBetAmount: { value: h('span', total.value.effectiveBetAmount) },
                lossWinAmount: { value: h('span', total.value.lossWinAmount) },
                betOrderStatus: { value: h('span', total.value.betOrderStatus) },
                betDate: { value: h('span', total.value.betDate) },
                settleDate: { value: h('span', total.value.settleDate) },
            },
        ];
    };
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item label="会员账号" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.memberName" />
            </n-form-item>
            <n-form-item label="第三方会员账号" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.memberNameThird" />
            </n-form-item>
            <n-form-item label="注单号" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.betNo" />
            </n-form-item>
            <n-form-item label="游戏" label-placement="left" :show-feedback="false">
                <n-select v-model:value="params.gameId" :options="timeList" class="w-160" />
            </n-form-item>
            <n-form-item label="状态" label-placement="left" :show-feedback="false">
                <n-select v-model:value="params.betOrderStatus" :options="timeList" class="w-160" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="daterange"
                    :start-placeholder="$t('start_date')"
                    :end-placeholder="$t('end_date')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <n-button type="primary" @click="handleQuery" :loading="searchLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('query') }}
            </n-button>
            <n-button @click="handleReset" type="warning" :loading="resetLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('reset') }}
            </n-button>
            <n-button type="default" :loading="exportLoading" @click="handleExporttable($t('betting_records'))" v-auth="'export'">
                <template #icon>
                    <TheIcon icon="ant-design:export-outlined" :size="16" />
                </template>
                {{ $t('export') }}
            </n-button>
        </n-space>
        <CustomdataTable :summary="summary" :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
