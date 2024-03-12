<script lang="tsx" setup>
    import { type DataTableColumns, NSpace, NButton, NTag } from 'naive-ui';
    import { TheIcon, IconButton, CustomImage } from '@/components/custom/index';
    import { useList, useGameVenueList } from '@/hooks';
    import { postqueryBettingRecords } from '@/api';

    interface total {
        totalBetAmount: number;
        totalEffectiveBetAmount: number;
        totalLossWinAmount: number;
    }
    const { t } = useI18n();

    const betOrderStatus = [
        { value: '', label: t('全部 ') },
        { value: 1, label: t('已结算') },
        { value: 2, label: t('未结算') },
        { value: 3, label: t('已取消') },
    ];
    const searchDateType = [
        { value: 1, label: t('下注时间查询') },
        { value: 2, label: t('结算时间查询') },
    ];
    const { gameVenueList } = useGameVenueList();

    const params = ref({
        pageNum: 1,
        pageSize: 20,
        betOrderStatus: '',
    });

    const { tableLoading, dataList, searchLoading, resetLoading, range, pagination, handleQuery, handleReset, handleupdateRange } = useList<
        betRecordParams,
        Request_API.betRecords,
        total
    >({
        params,
        queryMethod: postqueryBettingRecords,
        totalKey: 'gameBetStatisticsVo',
        rangeOptions: ['dateStart', 'dateEnd'],
    });

    const columns: DataTableColumns<Request_API.Game> = [
        {
            title: t('会员账号'),
            key: 'memberName',
            width: 200,
            align: 'center',
            fixed: 'left',
        },
        {
            title: t('手机号'),
            key: 'memberPhone',
            width: 200,
            align: 'center',
        },
        {
            title: t('第三方会员账号'),
            key: 'memberNameThird',
            width: 200,
            align: 'center',
        },
        {
            title: t('注单号'),
            key: 'betNo',
            width: 200,
            align: 'center',
        },
        {
            title: t('游戏场馆'),
            key: 'venueName',
            width: 150,
            align: 'center',
        },

        {
            title: t('游戏名称'),
            key: 'gameName',
            width: 150,
            align: 'center',
        },
        {
            title: t('下注内容'),
            key: 'betContent',
            width: 150,
            align: 'center',
        },
        {
            title: t('下注金额'),
            key: 'betAmount',
            width: 150,
            align: 'center',
        },
        {
            title: t('有效投注'),
            key: 'effectiveBetAmount',
            width: 150,
            align: 'center',
        },
        {
            title: t('输赢'),
            key: 'lossWinAmount',
            width: 150,
            align: 'center',
        },
        {
            title: t('状态'),
            key: 'betOrderStatus',
            width: 150,
            align: 'center',
            render(row) {
                return row.betOrderStatus === 1 ? (
                    <NTag type="success">{t('已结算')}</NTag>
                ) : row.betOrderStatus === 2 ? (
                    <NTag type="warning">{t('未结算')}</NTag>
                ) : row.betOrderStatus === 3 ? (
                    <NTag type="error">{t('已取消')}</NTag>
                ) : null;
            },
        },
        {
            title: t('下注时间'),
            key: 'betDate',
            width: 150,
            align: 'center',
        },
        {
            title: t('结算时间'),
            key: 'settleDate',
            width: 150,
            align: 'center',
        },
    ];
</script>
<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('会员账号')">
                <CustomInput type="text" v-model:value="params.memberName" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-form-item :label="$t('第三方会员账号')" label-placement="left" :show-feedback="false">
                <CustomInput type="text" v-model:value="params.memberNameThird" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-form-item :label="$t('注单号')" label-placement="left" :show-feedback="false">
                <CustomInput type="text" v-model:value="params.betNo" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-form-item :label="$t('游戏')" label-placement="left" :show-feedback="false">
                <n-select
                    class="w-180"
                    type="text"
                    v-model:value="params.venueId"
                    :placeholder="$t('请输入')"
                    :options="gameVenueList"
                    label-field="gameVenueNameCn"
                    value-field="id" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false">
                <n-select class="w-180" type="text" v-model:value="params.gameId" :placeholder="$t('请输入')" :options="betOrderStatus" />
            </n-form-item>
            <n-form-item :label="$t('状态')" label-placement="left" :show-feedback="false">
                <n-select class="w-180" type="text" v-model:value="params.betOrderStatus" :placeholder="$t('请输入')" :options="betOrderStatus" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false">
                <n-select class="w-180" type="text" v-model:value="params.searchDateType" :placeholder="$t('请输入')" :options="searchDateType" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="daterange"
                    :start-placeholder="$t('开始日期')"
                    :end-placeholder="$t('结束日期')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <n-button v-auth="'query'" type="primary" @click="handleQuery" :loading="searchLoading">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" />
                </template>
                {{ $t('查询') }}
            </n-button>
            <n-button v-auth="'query'" type="warning" @click="handleReset" :loading="resetLoading">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" />
                </template>
                {{ $t('重置') }}
            </n-button>
        </n-space>
        <CustomdataTable fixedWidth :loading="tableLoading" :columns="columns" :data="dataList" :pagination="pagination" />
    </CommonPage>
</template>
<style lang="scss" scoped></style>
