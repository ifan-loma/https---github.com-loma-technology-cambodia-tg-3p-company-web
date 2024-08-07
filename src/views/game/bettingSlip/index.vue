<script lang="tsx" setup>
    import { getfindAllMerchant, postqueryGameListBasedonVenue, reportBetRecordPage } from '@/api';
    import { TheIcon } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import { NButton, NSpace, NTag, type DataTableColumns } from 'naive-ui';

    const { t } = useI18n();

    const params = ref({
        pageNum: 1,
        pageSize: 20,
        memberName: '', //会员账号
        memberNameThird: '', //第三方会员账号
        betNo: '', //注单号
        venueCode: '', //场馆code
        gameCategoryId: undefined, //游戏分类id
        gameId: undefined, //游戏id
        betOrderStatus: '', //注单状态 0:已取消,1未结算,2已结算
        searchDateType: 1, //1-下注时间 2-结算时间
        dateStart: '', //时间-起始
        dateEnd: '', //时间-结束
    });

    const { tableLoading, dataList, searchLoading, resetLoading, range, pagination, handleQuery, handleReset, handleupdateRange } = useList<any, any>(
        {
            params,
            queryMethod: reportBetRecordPage,
            rangeOptions: ['dateStart', 'dateEnd'],
        },
    );

    const betOrderStatus = [
        { value: '', label: t('全部 ') },
        { value: 0, label: t('已取消') },
        { value: 1, label: t('未结算') },
        { value: 2, label: t('已结算') },
    ];
    const searchDateType = [
        { value: 1, label: t('下注时间') },
        { value: 2, label: t('结算时间') },
    ];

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

    const summary = () => {
        return [
            {
                memberName: { value: [h('span', t('总计'))] },
                memberPhone: { value: h('span', '') },
                memberNameThird: { value: h('span', '') },
                betNo: { value: h('span', '') },
                venueName: { value: h('span', '') },
                gameName: { value: h('span', '') },
                betContent: { value: h('span', '') },
                betAmount: { value: h('span', total.value?.totalBetAmount) },
                effectiveBetAmount: { value: h('span', total.value?.totalEffectiveBetAmount) },
                lossWinAmount: {
                    value: h(
                        'span',
                        { style: (total.value?.totalLossWinAmount as number) > 0 ? 'color: green' : 'color: red' },
                        total.value?.totalLossWinAmount,
                    ),
                },
                betOrderStatus: { value: h('span', '') },
                betDate: { value: h('span', '') },
                settleDate: { value: h('span', '') },
            },
        ];
    };

    const gamesList = ref([]);
    const getGameList = async () => {
        try {
            gamesList.value = [];
            const { datas } = await postqueryGameListBasedonVenue({ params: { venueId: params.value.venueId, paramsFlag: 1 } });
            gamesList.value = datas;
        } catch (error) {
            console.log(error);
        }
    };

    const gameVenueList = ref([]);
    const getGameVenueList = async () => {
        gameVenueList.value = [];
        try {
            const { datas } = await getfindAllMerchant();
            gameVenueList.value = datas.unshift({});
        } catch (err) {
            console.log(err);
        }
    };

    onMounted(() => {
        getGameVenueList();
    });
</script>
<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('会员账号')">
                <n-input v-model:value="params.memberName" :placeholder="$t('会员账号')" class="w-140" />
            </n-form-item>
            <n-form-item :label="$t('第三方会员账号')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.memberNameThird" :placeholder="$t('第三方会员账号')" class="w-140" />
            </n-form-item>
            <n-form-item :label="$t('注单号')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.betNo" :placeholder="$t('注单号')" class="w-140" />
            </n-form-item>

            <n-form-item :label="$t('游戏')" label-placement="left" :show-feedback="false">
                <n-input-group class="w-280">
                    <n-select
                        :style="{ width: '40%' }"
                        v-model:value="params.venueCode"
                        :placeholder="$t('游戏场馆')"
                        :options="gameVenueList"
                        filterable
                        label-field="gameVenueNameCn"
                        value-field="gameVenueCode"
                        @update:value="getGameList"></n-select>
                    <n-select
                        :style="{ width: '60%' }"
                        v-model:value="params.gameId"
                        :placeholder="$t('请选择')"
                        :options="gamesList"
                        value-field="id"
                        label-field="gameNameCn" />
                </n-input-group>
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false">
                <n-input-group>
                    <n-select class="w-120" type="text" v-model:value="params.searchDateType" :placeholder="$t('请选择')" :options="searchDateType" />
                    <n-date-picker
                        class="w-380"
                        v-model:value="range"
                        type="datetimerange"
                        :default-time="['00:00:00', '23:59:59']"
                        :start-placeholder="$t('开始日期')"
                        :end-placeholder="$t('结束日期')"
                        @update:formatted-value="handleupdateRange" />
                </n-input-group>
            </n-form-item>
            <n-form-item :label="$t('状态')" label-placement="left" :show-feedback="false">
                <n-select class="w-140" type="text" v-model:value="params.betOrderStatus" :placeholder="$t('状态')" :options="betOrderStatus" />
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
