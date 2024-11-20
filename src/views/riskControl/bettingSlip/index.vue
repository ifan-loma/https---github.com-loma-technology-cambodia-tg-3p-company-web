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
        venueId: '',
    });

    const { tableLoading, dataList, searchLoading, resetLoading, total, range, pagination, handleQuery, handleReset, handleupdateRange } = useList({
        params,
        queryMethod: reportBetRecordPage,
        rangeOptions: ['dateStart', 'dateEnd'],
    });

    const betOrderStatus = [
        { value: '', label: t('all') },
        { value: 0, label: t('cancelled') },
        { value: 1, label: t('unsettled') },
        { value: 2, label: t('settled') },
    ];
    const searchDateType = [
        { value: 1, label: t('betting_time') },
        { value: 2, label: t('settlement_time') },
    ];

    const columns: DataTableColumns<Request_API.betRecords> = [
        {
            title: t('member_account'),
            key: 'memberName',
            width: 200,
            align: 'center',
            fixed: 'left',
        },
        {
            title: t('phone_number'),
            key: 'memberPhone',
            width: 200,
            align: 'center',
        },
        {
            title: t('third-party_member_account'),
            key: 'memberNameThird',
            width: 200,
            align: 'center',
        },
        {
            title: t('bet_number'),
            key: 'betNo',
            width: 200,
            align: 'center',
        },
        {
            title: t('game_venue'),
            key: 'venueName',
            width: 150,
            align: 'center',
        },

        {
            title: t('game_name'),
            key: 'gameName',
            width: 150,
            align: 'center',
        },
        {
            title: t('betting_content'),
            key: 'betContent',
            width: 150,
            align: 'center',
        },
        {
            title: t('bet_amount'),
            key: 'betAmount',
            width: 150,
            align: 'center',
            sorter: (row1, row2) => row1.betAmount - row2.betAmount,
        },
        {
            title: t('valid_bet'),
            key: 'effectiveBetAmount',
            width: 150,
            align: 'center',
            sorter: (row1, row2) => row1.effectiveBetAmount - row2.effectiveBetAmount,
        },
        {
            title: t('win/loss'),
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
            title: t('status'),
            key: 'betOrderStatus',
            width: 150,
            align: 'center',
            render(row) {
                return row.betOrderStatus === 1 ? (
                    <NTag round type="success">
                        {t('settled')}
                    </NTag>
                ) : row.betOrderStatus === 2 ? (
                    <NTag round type="warning">
                        {t('unsettled')}
                    </NTag>
                ) : row.betOrderStatus === 3 ? (
                    <NTag round type="error">
                        {t('cancelled')}
                    </NTag>
                ) : null;
            },
        },
        {
            title: t('betting_time'),
            key: 'betDate',
            width: 200,
            align: 'center',
        },
        {
            title: t('settlement_time'),
            key: 'settleDate',
            width: 200,
            align: 'center',
        },
    ];

    const summary = () => {
        return [
            {
                memberName: { value: [h('span', t('total_'))] },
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
    <CommonPage class="cus-scroll-y wh-full p-10 flex-col">
        <n-space inline class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('member_account')">
                <n-input v-model:value="params.memberName" :placeholder="$t('member_account')" class="w-140" />
            </n-form-item>
            <n-form-item :label="$t('third-party_member_account')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.memberNameThird" :placeholder="$t('third-party_member_account')" class="w-140" />
            </n-form-item>
            <n-form-item :label="$t('bet_number')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.betNo" :placeholder="$t('bet_number')" class="w-140" />
            </n-form-item>

            <n-form-item :label="$t('game')" label-placement="left" :show-feedback="false">
                <n-input-group class="w-280">
                    <n-select
                        :style="{ width: '40%' }"
                        v-model:value="params.venueCode"
                        :placeholder="$t('game_venue')"
                        :options="gameVenueList"
                        filterable
                        label-field="gameVenueNameCn"
                        value-field="gameVenueCode"
                        @update:value="getGameList"></n-select>
                    <n-select
                        :style="{ width: '60%' }"
                        v-model:value="params.gameId"
                        :placeholder="$t('please_select')"
                        :options="gamesList"
                        value-field="id"
                        label-field="gameNameCn" />
                </n-input-group>
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false">
                <n-input-group>
                    <n-select
                        class="w-120"
                        type="text"
                        v-model:value="params.searchDateType"
                        :placeholder="$t('please_select')"
                        :options="searchDateType" />
                    <n-date-picker
                        class="w-380"
                        v-model:value="range"
                        type="datetimerange"
                        :default-time="['00:00:00', '23:59:59']"
                        :start-placeholder="$t('start_date')"
                        :end-placeholder="$t('end_date')"
                        @update:formatted-value="handleupdateRange" />
                </n-input-group>
            </n-form-item>
            <n-form-item :label="$t('status')" label-placement="left" :show-feedback="false">
                <n-select class="w-140" type="text" v-model:value="params.betOrderStatus" :placeholder="$t('status')" :options="betOrderStatus" />
            </n-form-item>

            <n-button v-auth="'query'" type="primary" @click="handleQuery" :loading="searchLoading">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" />
                </template>
                {{ $t('query') }}
            </n-button>
            <n-button v-auth="'query'" type="warning" @click="handleReset" :loading="resetLoading">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" />
                </template>
                {{ $t('reset') }}
            </n-button>
        </n-space>
        <CustomdataTable :loading="tableLoading" :columns="columns" :data="dataList" :pagination="pagination" :summary="summary" />
    </CommonPage>
</template>
