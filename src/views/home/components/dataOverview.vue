<script lang="tsx" setup>
    import { queryMerchantHomePage } from '@/api';
    import { getLastThreeMonths, getMonth, getToday, getYesterday } from '@/utils';

    interface DateType {
        value: number;
        label: string;
        loading: boolean;
    }

    const { t } = useI18n();

    const now = ref('--');

    const selectBtnIndex = ref(1);

    const dateOptions = ref<DateType[]>([
        {
            value: 1,
            label: t('today_'),
            loading: false,
        },
        {
            value: 2,
            label: t('yesterday_'),
            loading: false,
        },
        {
            value: 5,
            label: t('this_month'),
            loading: false,
        },
        {
            value: 6,
            label: t('total_'),
            loading: false,
        },
    ]);

    interface CardData {
        id: string;
        title: string;
        text: String;
        value: number;
        unit: string;
        icon: string;
        decimals?: number;
    }

    const cardData = ref<CardData[]>([
        {
            id: 'rechargeFirstMemberCount',
            title: t('Number_of_first_deposits_by_subordinate_agents'),
            text: t('Number_of_first_deposits_by_subordinate_agents'),
            value: 0,
            unit: '',
            icon: 'ant-design:user-outlined',
            decimals: 0,
        },
        {
            id: 'rechargeFirstOrderAmount',
            title: t('Sub_agent_first_deposit_amount'),
            text: t('Sub_agent_first_deposit_amount'),
            value: 0,
            unit: '',
            icon: 'ant-design:user-outlined',
            decimals: 0,
        },
        {
            id: 'addMemberCount',
            title: t('number_of_new'),
            text: t('number_of_new'),
            value: 0,
            unit: '',
            icon: 'ant-design:user-outlined',
            decimals: 0,
        },
        {
            id: 'addUnderMemberCount',
            title: t('number_of_new_direct'),
            text: t('number_of_new_direct'),
            value: 0,
            unit: '',
            icon: 'ant-design:user-outlined',
            decimals: 0,
        },
        {
            id: 'activeMemberCount',
            title: t('number_of_active_lower-level'),
            text: t('number_of_active_lower-level'),
            value: 0,
            unit: '',
            icon: 'ant-design:user-outlined',
            decimals: 0,
        },
        {
            id: 'activeUnderMemberCount',
            title: t('number_of_active'),
            text: t('number_of_active'),
            value: 0,
            unit: '',
            icon: 'ant-design:user-outlined',
            decimals: 0,
        },
        {
            id: 'rechargeOrderCount',
            title: t('number_of_lower-level_agent'),
            text: t('number_of_lower-level_agent'),
            value: 0,
            unit: '',
            icon: 'ant-design:money-collect-outlined',
            decimals: 0,
        },
        {
            id: 'rechargeOrderAmount',
            title: t('lower_level_agent'),
            text: t('lower_level_agent'),
            value: 0,
            unit: '',
            icon: 'ant-design:money-collect-outlined',
        },
        {
            id: 'rechargeUnderOrderCount',
            title: t('Direct_membership_recharge_orders'),
            text: t('Direct_membership_recharge_orders'),
            value: 0,
            unit: '',
            icon: 'ant-design:money-collect-outlined',
            decimals: 0,
        },
        {
            id: 'rechargeUnderOrderAmount',
            title: t('Direct_membership_recharge_amount'),
            text: t('Direct_membership_recharge_amount'),
            value: 0,
            unit: '',
            icon: 'ant-design:money-collect-outlined',
        },

        {
            id: 'drawOrderCount',
            title: t('Subordinate_agent_withdrawal_bills'),
            text: t('Subordinate_agent_withdrawal_bills'),
            value: 0,
            unit: '',
            icon: 'ant-design:money-collect-outlined',
            decimals: 0,
        },
        {
            id: 'drawOrderAmount',
            title: t('subordinates_withdrawal_amount'),
            text: t('subordinates_withdrawal_amount'),
            value: 0,
            unit: '',
            icon: 'ant-design:money-collect-outlined',
        },

        {
            id: 'drawUnderOrderCount',
            title: t('direct_member_withdrawal'),
            text: t('direct_member_withdrawal'),
            value: 0,
            unit: '',
            icon: 'ant-design:money-collect-outlined',
            decimals: 0,
        },
        {
            id: 'drawUnderOrderAmount',
            title: t('direct_member_withdrawal_amount'),
            text: t('direct_member_withdrawal_amount'),
            value: 0,
            unit: '',
            icon: 'ant-design:money-collect-outlined',
            decimals: 0,
        },
        {
            id: 'betAmount',
            title: t('sub_agent_betting'),
            text: t('sub_agent_betting'),
            value: 0,
            unit: '',
            icon: 'ant-design:money-collect-outlined',
        },

        {
            id: 'betUnderAmount',
            title: t('direct_member'),
            text: t('direct_member'),
            value: 0,
            unit: '',
            icon: 'ant-design:money-collect-outlined',
        },

        {
            id: 'memberWinLossAmount',
            title: t('sub_agent_win_loss'),
            text: t('sub_agent_win_loss'),
            value: 0,
            unit: '',
            icon: 'ant-design:money-collect-outlined',
        },

        {
            id: 'memberUnderWinLossAmount',
            title: t('direct_member_win/loss'),
            text: t('direct_member_win/loss'),
            value: 0,
            unit: '',
            icon: 'ant-design:money-collect-outlined',
        },

        {
            id: 'sendGameBetAmount',
            title: t('sub-agent_status'),
            text: t('sub-agent_status'),
            value: 0,
            unit: '',
            icon: 'ant-design:money-collect-outlined',
        },

        {
            id: 'sendUnderGameBetAmount',
            title: t('direct_member_distributed'),
            text: t('direct_member_distributed'),
            value: 0,
            unit: '',
            icon: 'ant-design:money-collect-outlined',
        },

        // {
        //     id: 'settleAmount',
        //     title: t('Total_settlement_of_lower_level_agents'),
        //     text: t(
        //         'Total_amount_of_lower_level_agency_settlement_company_all_income_expenditure_three_way_game_platform_cost_three_party_game_activity_costs',
        //     ),
        //     value: 0,
        //     unit: '',
        //     icon: 'ant-design:money-collect-outlined',
        // },
        // {
        //     id: 'settleUnderAmount',
        //     title: t('Direct_membership_settlement_total'),
        //     text: t(
        //         'Total_amount_of_membership_settlement_company_all_income_expenditure_three_way_game_platform_cost_three_party_game_activity_costs',
        //     ),
        //     value: 0,
        //     unit: '',
        //     icon: 'ant-design:money-collect-outlined',
        // },
        {
            id: 'grossProfitAmount',
            title: t('today_gross_profit_1'),
            text: t('today_gross_profit_1'),
            value: 0,
            unit: '',
            icon: 'ant-design:money-collect-outlined',
        },

        {
            id: 'firstUnderRechargeCount',
            title: t('direct_member_first'),
            text: t('direct_member_first'),
            value: 0,
            unit: '',
            icon: 'ant-design:money-collect-outlined',
        },

        {
            id: 'firstUnderRechargeAmount',
            title: t('direct_member_first_deposit'),
            text: t('direct_member_first_deposit'),
            value: 0,
            unit: '',
            icon: 'ant-design:money-collect-outlined',
            decimals: 0,
        },
        {
            id: 'onlineCount',
            title: t('real_time'),
            text: t('real_time'),
            value: 0,
            unit: '',
            icon: 'ant-design:money-collect-outlined',
        },
    ]);

    const params = ref<Request_API.homeReportParams>({
        searchStartTime: getToday().startDate,
        searchEndTime: getToday().endDate,
        searchTimeType: 1,
        merchantId: '',
    });

    const selectDateType = async (item: any) => {
        if (selectBtnIndex.value === item.value) return;
        selectBtnIndex.value = item.value;
        item.loading = true;
        params.value.searchTimeType = item.value;
        if (item.value === 1) {
            params.value.searchStartTime = getToday().startDate;
            params.value.searchEndTime = getToday().endDate;
        } else if (item.value === 2) {
            params.value.searchStartTime = getYesterday().startDate;
            params.value.searchEndTime = getYesterday().endDate;
        } else if (item.value === 5) {
            params.value.searchStartTime = getMonth().startDate;
            params.value.searchEndTime = getMonth().endDate;
        } else if (item.value === 6) {
            params.value.searchStartTime = getLastThreeMonths().startDate;
            params.value.searchEndTime = getLastThreeMonths().endDate;
        }
        await getData();
        item.loading = false;
    };

    //获取统计数据
    const getData = async () => {
        try {
            const { datas } = await queryMerchantHomePage({
                params: params.value,
            });
            cardData.value.forEach((item: any) => {
                item.value = datas[item.id];
            });
            now.value = datas.updateTime ?? '--';
        } catch (err) {
            console.error(err);
        }
    };

    onMounted(() => {
        getData();
    });

    defineExpose({
        getData,
    });
</script>

<template>
    <n-list bordered class="mt-15">
        <template #header>
            <div class="flex justify-between">
                <n-button text type="primary" class="font-700 text-16">
                    <template #icon>
                        <TheIcon icon="healthicons:emergency-operations-center-outline"></TheIcon>
                    </template>
                    <div class="flex items-center h-100%">
                        <span class="text-16 font-bold">{{ $t('operational_data') }}</span>
                        <span class="ml-10 text-12 text-#aaaaaa">({{ $t('last_update') }}：{{ now }})</span>
                    </div>
                </n-button>
                <div class="flex flex-wrap">
                    <n-button-group>
                        <n-button
                            ghost
                            :loading="item.loading"
                            :type="selectBtnIndex === item.value ? 'primary' : undefined"
                            v-for="(item, index) in dateOptions"
                            :key="index"
                            @click="selectDateType(item)">
                            <template #icon>
                                <icon-ant-design:carry-out-outlined />
                            </template>
                            {{ item.label }}
                        </n-button>
                    </n-button-group>
                </div>
            </div>
        </template>
        <n-grid cols="s:1 m:2 l:4" responsive="screen" :x-gap="16" :y-gap="16" class="p-15">
            <n-grid-item
                v-for="(item, index) in selectBtnIndex === 1 ? cardData : cardData.filter(v => v.id !== 'onlineCount' && v.id !== 'onlineUnderCount')"
                :key="index">
                <n-card class="rounded-10" size="small">
                    <div class="flex justify-between">
                        <n-ellipsis style="max-width: 90%" :tooltip="false">
                            <n-tag :bordered="false" type="success">{{ item.title }}</n-tag>
                        </n-ellipsis>
                        <IconButton type="warning" icon="ant-design:exclamation-circle-outlined" :text="(item.text as string)" />
                    </div>
                    <div class="flex justify-between pt-12px">
                        <TheIcon :icon="item.icon" :size="25" />
                        <span class="text-20 font-700">
                            {{ item.value }}
                        </span>
                    </div>
                </n-card>
            </n-grid-item>
        </n-grid>
    </n-list>
</template>
