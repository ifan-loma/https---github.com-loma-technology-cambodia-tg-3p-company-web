<script lang="tsx" setup>
    import { postqueryBettingRecords, postqueryGameListBasedonVenue } from '@/api';
    import { TheIcon } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import { useGameVenueStore } from '@/store';
    import { DataTableCreateSummary, NButton, NSpace, NTag, type DataTableColumns } from 'naive-ui';

    interface totalKey {
        totalBetAmount: number;
        totalEffectiveBetAmount: number;
        totalLossWinAmount: number;
    }
    const { t } = useI18n();
    const gamesList = ref([]);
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

    const gameVenueStore = useGameVenueStore();
    const params = ref({
        pageNum: 1,
        pageSize: 20,
        betOrderStatus: '',
        memberName: '',
        venueId: null,
        memberNameThird: '',
        betNo: '',
        gameId: null,
        searchDateType: null,
        orderField: '',
        orderType: null,
    });

    const { tableLoading, dataList, searchLoading, resetLoading, range, pagination, handleQuery, handleReset, handleupdateRange, total } = useList<
        Request_API.betRecordParams,
        Request_API.betRecords,
        totalKey
    >({
        params,
        queryMethod: postqueryBettingRecords,
        totalKey: 'gameBetStatisticsVo',
        rangeOptions: ['dateStart', 'dateEnd'],
    });

    const columns: DataTableColumns<Request_API.betRecords> = [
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
            sorter: (row1, row2) => row1.betAmount - row2.betAmount,
        },
        {
            title: t('有效投注'),
            key: 'effectiveBetAmount',
            width: 150,
            align: 'center',
            sorter: (row1, row2) => row1.effectiveBetAmount - row2.effectiveBetAmount,
        },
        {
            title: t('输赢'),
            key: 'lossWinAmount',
            width: 150,
            align: 'center',
            sorter: (row1, row2) => row1.lossWinAmount - row2.lossWinAmount,
            render(row) {
                return row.lossWinAmount > 0 ? (
                    <span style={{ color: '#007200' }}>{row.lossWinAmount}</span>
                ) : (
                    <span style={{ color: 'red' }}>{row.lossWinAmount}</span>
                );
            },
        },
        {
            title: t('状态'),
            key: 'betOrderStatus',
            width: 150,
            align: 'center',
            render(row) {
                return row.betOrderStatus === 1 ? (
                    <NTag round type="success">
                        {t('已结算')}
                    </NTag>
                ) : row.betOrderStatus === 2 ? (
                    <NTag round type="warning">
                        {t('未结算')}
                    </NTag>
                ) : row.betOrderStatus === 3 ? (
                    <NTag round type="error">
                        {t('已取消')}
                    </NTag>
                ) : null;
            },
        },
        {
            title: t('下注时间'),
            key: 'betDate',
            width: 200,
            align: 'center',
        },
        {
            title: t('结算时间'),
            key: 'settleDate',
            width: 200,
            align: 'center',
        },
    ];

    const createSummary: DataTableCreateSummary<any> = () => {
        return [
            {
                memberName: {
                    value: [h('span', t('总计'))],
                    colSpan: 1,
                },
                memberPhone: {
                    value: h('span', ''),
                    colSpan: 1,
                },
                memberNameThird: {
                    value: h('span', ''),
                    colSpan: 1,
                },
                betNo: {
                    value: h('span', ''),
                    colSpan: 1,
                },
                venueName: {
                    value: h('span', ''),
                    colSpan: 1,
                },
                gameName: {
                    value: h('span', ''),
                    colSpan: 1,
                },
                betContent: {
                    value: h('span', ''),
                    colSpan: 1,
                },

                betAmount: {
                    value: h('span', total.value?.totalBetAmount),
                    colSpan: 1,
                },

                effectiveBetAmount: {
                    value: h('span', total.value?.totalEffectiveBetAmount),
                    colSpan: 1,
                },

                lossWinAmount: {
                    value: h(
                        'span',
                        { style: (total.value?.totalLossWinAmount as number) > 0 ? 'color: green' : 'color: red' },
                        total.value?.totalLossWinAmount,
                    ),
                    colSpan: 1,
                },
                betOrderStatus: {
                    value: h('span', ''),
                    colSpan: 1,
                },
                betDate: {
                    value: h('span', ''),
                    colSpan: 1,
                },
                settleDate: {
                    value: h('span', ''),
                    colSpan: 1,
                },
            },
        ];
    };
    const summary = createSummary;

    const getGameList = async () => {
        const { datas } = await postqueryGameListBasedonVenue({ params: { venueId: params.value.venueId, paramsFlag: 1 } });
        gamesList.value = datas;
    };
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
                    :placeholder="$t('请选择')"
                    :options="gameVenueStore.gameVenueList"
                    label-field="gameVenueNameCn"
                    value-field="id"
                    @update:value="getGameList" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false">
                <n-select
                    class="w-180"
                    type="text"
                    v-model:value="params.gameId"
                    :placeholder="$t('请选择')"
                    :options="gamesList"
                    value-field="id"
                    label-field="gameNameCn" />
            </n-form-item>
            <n-form-item :label="$t('状态')" label-placement="left" :show-feedback="false">
                <n-select class="w-180" type="text" v-model:value="params.betOrderStatus" :placeholder="$t('请选择')" :options="betOrderStatus" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false">
                <n-select class="w-180" type="text" v-model:value="params.searchDateType" :placeholder="$t('请选择')" :options="searchDateType" />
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
        <CustomdataTable :loading="tableLoading" :columns="columns" :data="dataList" :pagination="pagination" :summary="summary" />
    </CommonPage>
</template>
<style lang="scss" scoped></style>
