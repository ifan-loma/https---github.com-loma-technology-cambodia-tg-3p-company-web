<script lang="tsx" setup>
    import {
        exportMemberGeneralReportExport,
        getVipManageconfig,
        postMemberGeneralReportPage,
        queryMemberGeneralReportRecount,
        queryMerchantGameCode,
    } from '@/api';
    import { TheIcon } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import { getToday } from '@/utils';
    import { NButton, NSpace, type DataTableColumns } from 'naive-ui';

    defineOptions({
        name: 'MasterMembershipStatement',
    });
    const { t } = useI18n();

    const isVenueCode = ref(false);

    const params = ref<any>({
        pageNum: 1,
        pageSize: 20,
        memberId: 0,
        vipLevel: '',
        venueCode: '',
        memberAccount: '',
        timeZoneIdentifier: 2,
        orderField: '', //排序字段-(betAmount betEffectiveAmount userWinLossAmount washAmount rechargeAmount withdrawalAmount bonusAmount)
        orderType: '', //排序类型 1-降序 0-升序
        dateStart: getToday().startDateWithoutTime,
        dateEnd: getToday().endDateWithoutTime,
    });

    const date = ref(null);

    const timeList = [
        {
            label: t('beijing_time'),
            value: 2,
        },
        {
            label: t('eastern_query'),
            value: 1,
        },
    ];

    const {
        range,
        dataList,
        tableLoading,
        searchLoading,
        resetLoading,
        pagination,
        total,
        subtotal,
        exportLoading,
        handleQuery,
        handleupdateRange,
        handleReset,
        getData,
        handleExporttable,
        handleSorterChange,
    } = useList<Request_API.operationLogParams, Request_API.operationLogResult>({
        params,
        queryMethod: postMemberGeneralReportPage,
        rangeOptions: ['dateStart', 'dateEnd'],
        totalKey: 'memberGeneralReportSummaryVo',
        subtotalKey: 'memberGeneralReportCurrencyVo',
        exportMethod: exportMemberGeneralReportExport,
        isInit: false,
    });

    const columns: DataTableColumns<Request_API.operationLogResult> = [
        {
            title: t('member_account'),
            key: 'memberAccount',
            align: 'center',
            fixed: 'left',
        },
        {
            title: t('Venues_Code'),
            key: 'venueCode',
            align: 'center',
            render(row: any) {
                return isVenueCode.value ? row.venueCode : '-';
            },
        },
        {
            title: t('vip_level'),
            key: 'vipLevel',
            align: 'center',
        },
        {
            title: t('grassroots_agent'),
            key: 'baseProxy',
            align: 'center',
        },
        {
            title: t('referrer_account'),
            key: 'recommender',
            align: 'center',
        },
        {
            title: t('number_of'),
            key: 'betCount',
            align: 'center',
            sorter: true,
        },
        {
            title: t('betting_amount'),
            key: 'betAmount',
            align: 'center',
            sorter: true,
        },
        {
            title: t('valid_betting'),
            key: 'betEffectiveAmount',
            align: 'center',
            sorter: true,
        },
        {
            title: t('user_wins'),
            key: 'userWinLossAmount',
            align: 'center',
            sorter: true,
            render(row: any) {
                return (
                    <NButton text type={Number(row.userWinLossAmount) > 0 ? 'success' : Number(row.userWinLossAmount) < 0 ? 'error' : ''}>
                        {{
                            default: () => row.userWinLossAmount,
                            icon: () =>
                                Number(row.userWinLossAmount) !== 0 ? (
                                    <TheIcon
                                        icon={Number(row.userWinLossAmount) > 0 ? 'ant-design:arrow-up-outlined' : 'ant-design:arrow-down-outlined'}
                                    />
                                ) : undefined,
                        }}
                    </NButton>
                );
            },
        },
        {
            title: t('washing_amount'),
            key: 'washAmount',
            align: 'center',
            sorter: true,
        },
        {
            title: t('commission_for'),
            key: 'p2PCommissionAmount',
            align: 'center',
            sorter: true,
        },

        {
            title: t('daily_reward'),
            key: 'dailyRewardAmount',
            align: 'center',
        },
        {
            title: t('promotion_reward'),
            key: 'promotionRewardAmount',
            align: 'center',
        },
        {
            title: t('Free_lucky_turntable'),
            key: 'freeRewardAmount',
            align: 'center',
        },
        {
            title: t('Super_lucky_turntable'),
            key: 'superRewardAmount',
            align: 'center',
        },
        {
            title: t('Sign_up_Bonus'),
            key: 'registerRewardAmount',
            align: 'center',
        },
        {
            title: t('Recharge_reward'),
            key: 'rechargeRewardAmount',
            align: 'center',
        },

        {
            title: t('First_Starting_Active_Reward'),
            key: 'firstRewardAmount',
            align: 'center',
        },
        {
            title: t('Competition_Rewards'),
            key: 'matchRewardAmount',
            align: 'center',
        },
        {
            title: t('Reward_of_Flowing_Activity'),
            key: 'waterRewardAmount',
            align: 'center',
        },
        {
            title: t('Red_envelope_rain_reward'),
            key: 'rainRewardAmount',
            align: 'center',
        },
        {
            title: t('Invitation_activity_reward'),
            key: 'invitedRewardAmount',
            align: 'center',
        },

        {
            title: t('recharge_amount'),
            key: 'rechargeAmount',
            align: 'center',
            sorter: true,
        },
        {
            title: t('withdrawal_amount'),
            key: 'withdrawalAmount',
            align: 'center',
            sorter: true,
        },
        {
            title: t('bonus_'),
            key: 'bonusAmount',
            align: 'center',
            sorter: true,
        },
    ];

    const summary = () => {
        return [
            {
                memberAccount: { value: [h('span', t('subtotal'))] },
                betCount: { value: h('span', subtotal.value.betCount) },
                betAmount: { value: h('span', subtotal.value.betAmount) },
                betEffectiveAmount: { value: h('span', subtotal.value.betEffectiveAmount) },
                userWinLossAmount: {
                    value: h(
                        'span',
                        {
                            style: {
                                color: Number(subtotal.value.userWinLossAmount) > 0 ? 'green' : '#ed1324',
                                fontWeight: 'bold',
                            },
                        },
                        subtotal.value.userWinLossAmount,
                    ),
                },
                washAmount: { value: h('span', subtotal.value.washAmount) },
                p2PCommissionAmount: { value: h('span', subtotal.value.p2PCommissionAmount) },
                withdrawalHandlingFee: { value: h('span', subtotal.value.withdrawalHandlingFee) },
                rechargeAmount: { value: h('span', subtotal.value.rechargeAmount) },
                withdrawalAmount: { value: h('span', subtotal.value.withdrawalAmount) },
                bonusAmount: { value: h('span', subtotal.value.bonusAmount) },
                dailyRewardAmount: { value: h('span', subtotal.value.dailyRewardAmount) },
                promotionRewardAmount: { value: h('span', subtotal.value.promotionRewardAmount) },
                registerRewardAmount: { value: h('span', subtotal.value.registerRewardAmount) },
                rechargeRewardAmount: { value: h('span', subtotal.value.rechargeRewardAmount) },
                freeRewardAmount: { value: h('span', subtotal.value.freeRewardAmount) },
                firstRewardAmount: { value: h('span', subtotal.value.firstRewardAmount) },
                matchRewardAmount: { value: h('span', subtotal.value.matchRewardAmount) },
                waterRewardAmount: { value: h('span', subtotal.value.waterRewardAmount) },
                rainRewardAmount: { value: h('span', subtotal.value.rainRewardAmount) },
                invitedRewardAmount: { value: h('span', subtotal.value.invitedRewardAmount) },
                superRewardAmount: { value: h('span', subtotal.value.superRewardAmount) },
            },
            {
                memberAccount: { value: [h('span', t('total_'))] },
                betAmount: { value: h('span', total.value.betAmount) },
                betCount: { value: h('span', total.value.betCount) },
                betEffectiveAmount: { value: h('span', total.value.betEffectiveAmount) },
                userWinLossAmount: {
                    value: h(
                        'span',
                        {
                            style: {
                                color: Number(total.value.userWinLossAmount) > 0 ? 'green' : '#ed1324',
                                fontWeight: 'bold',
                            },
                        },
                        total.value.userWinLossAmount,
                    ),
                },
                washAmount: { value: h('span', total.value.washAmount) },
                p2PCommissionAmount: { value: h('span', total.value.p2PCommissionAmount) },
                withdrawalHandlingFee: { value: h('span', total.value.withdrawalHandlingFee) },
                rechargeAmount: { value: h('span', total.value.rechargeAmount) },
                withdrawalAmount: { value: h('span', total.value.withdrawalAmount) },
                bonusAmount: { value: h('span', total.value.bonusAmount) },
                dailyRewardAmount: { value: h('span', total.value.dailyRewardAmount) },
                promotionRewardAmount: { value: h('span', total.value.promotionRewardAmount) },
                registerRewardAmount: { value: h('span', total.value.registerRewardAmount) },
                rechargeRewardAmount: { value: h('span', total.value.rechargeRewardAmount) },
                freeRewardAmount: { value: h('span', total.value.freeRewardAmount) },
                firstRewardAmount: { value: h('span', total.value.firstRewardAmount) },
                matchRewardAmount: { value: h('span', total.value.matchRewardAmount) },
                waterRewardAmount: { value: h('span', total.value.waterRewardAmount) },
                rainRewardAmount: { value: h('span', total.value.rainRewardAmount) },
                invitedRewardAmount: { value: h('span', total.value.invitedRewardAmount) },
                superRewardAmount: { value: h('span', total.value.superRewardAmount) },
            },
        ];
    };

    const _handleQuery = () => {
        if (params.value.venueCode === '') {
            isVenueCode.value = false;
        } else {
            isVenueCode.value = true;
        }
        handleQuery();
    };

    //获取vip等级列表
    const levelList = ref<any[]>([]);
    const getVipLevelList = async () => {
        levelList.value = [];
        try {
            const { datas } = await getVipManageconfig();
            levelList.value = datas.configurations;
            levelList.value.unshift({
                vipLevel: '',
                vipLevelName: t('all'),
            });
        } catch (error) {
            console.error(error);
        }
    };

    //重置恢复初始化
    const _handleReset = () => {
        handleReset();
        params.value.venueCode = '';
        isVenueCode.value = false;
        range.value = [getToday().startTime, getToday().endTime];
        params.value.dateStart = getToday().startDateWithoutTime;
        params.value.dateEnd = getToday().endDateWithoutTime;
        dateType.value = 1;
        date.value = null;
    };

    //更修日期查询
    const dateType = ref(1);
    const setDataTime = (timeData: any, timestampData: any, type: number) => {
        dateType.value = type;
        params.value.dateStart = timeData[0].split(' ')[0];
        params.value.dateEnd = timeData[1].split(' ')[0];
        range.value = [];
        range.value[0] = timestampData[0];
        range.value[1] = timestampData[1];
        getData();
    };

    const _handleupdateRange = (val: any) => {
        dateType.value = 0;
        handleupdateRange(val);
    };

    const gameVenueList = ref<any[]>([]);

    const getGameVenueCodeList = async () => {
        gameVenueList.value = [];
        try {
            const { datas } = await queryMerchantGameCode();
            datas &&
                datas.forEach((item: any) => {
                    gameVenueList.value.push({
                        gameVenueCode: item.gameVenueCode,
                        gameVenueName: item.gameVenueCode,
                    });
                });
            gameVenueList.value.unshift({
                gameVenueCode: '',
                gameVenueName: t('all'),
            });
            getData();
        } catch (err) {
            console.error(err);
        }
    };

    //重新统计

    const reCountLoading = ref(false);
    const reCountHandle = async () => {
        try {
            reCountLoading.value = true;
            const res = await queryMemberGeneralReportRecount({
                params: {
                    date: date.value,
                    type: '1', //类型(1:会员总报表,2:场馆盈亏,3:会员盈亏,4:每日盈亏) 默认1:会员总报表
                },
            });
            window.$notification?.success({ title: res.message, duration: 3000 });
            getData();
        } finally {
            reCountLoading.value = false;
        }
    };

    //初始化默认今日
    onMounted(() => {
        getVipLevelList();
        getGameVenueCodeList();
        range.value = [getToday().startDateWithoutTime, getToday().endDateWithoutTime];
    });

    const disablePreviousDate = (ts: number) => {
        return ts > Date.now();
    };
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-10 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('member_account')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.memberAccount" :placeholder="$t('please_enter')" />
            </n-form-item>
            <n-form-item :label="t('venue_name')" label-placement="left" :show-feedback="false">
                <n-select
                    v-model:value="params.venueCode"
                    label-field="gameVenueName"
                    value-field="gameVenueCode"
                    :options="gameVenueList"
                    class="w-160" />
            </n-form-item>
            <n-form-item :label="$t('vip_level')" label-placement="left" :show-feedback="false">
                <n-select v-model:value="params.vipLevel" :options="levelList" label-field="vipLevelName" value-field="vipLevel" class="w-160" />
            </n-form-item>

            <n-form-item label-placement="left" :show-feedback="false">
                <n-select v-model:value="params.timeZoneIdentifier" :options="timeList" class="w-140" />
                <n-date-picker
                    class="w-280"
                    v-model:value="range"
                    type="daterange"
                    :start-placeholder="$t('start_date')"
                    :end-placeholder="$t('end_date')"
                    @update:formatted-value="_handleupdateRange" />
            </n-form-item>
            <n-button type="success" @click="_handleQuery" :loading="searchLoading" v-auth="'MasterMembershipStatement:query'">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('query') }}
            </n-button>
            <n-button @click="_handleReset" type="warning" :loading="resetLoading" v-auth="'MasterMembershipStatement:reset'">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('reset') }}
            </n-button>
        </n-space>
        <n-space class="mb-4">
            <n-form-item :label="$t('Recalculate_time')" label-placement="left" :show-feedback="false" v-auth="'MasterMembershipStatement:reCount'">
                <n-input-group>
                    <n-date-picker v-model:formatted-value="date" type="date" format="yyyy-MM-dd" :is-date-disabled="disablePreviousDate" />
                    <n-button @click="reCountHandle" type="primary" :loading="reCountLoading" :disabled="date ? false : true">
                        <template #icon>
                            <TheIcon icon="ant-design:reload-outlined" :size="16" />
                        </template>
                        {{ $t('Re_count') }}
                    </n-button>
                </n-input-group>
            </n-form-item>
        </n-space>
        <n-space justify="space-between" class="mb-2">
            <CustomDate @setDataTime="setDataTime" :dataType="dateType" />
            <n-button-group>
                <n-button type="primary" :loading="exportLoading" @click="handleExporttable($t('total_member'))">
                    <template #icon>
                        <TheIcon icon="ant-design:export-outlined" :size="16" />
                    </template>
                    {{ $t('export') }}
                </n-button>
            </n-button-group>
        </n-space>
        <CustomdataTable
            @update:sorter="handleSorterChange"
            :summary="summary"
            :pagination="pagination"
            :loading="tableLoading"
            :columns="columns"
            :data="dataList" />
    </CommonPage>
</template>
