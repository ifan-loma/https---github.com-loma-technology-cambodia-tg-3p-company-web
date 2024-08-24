<script lang="ts">
    export default {
        name: 'bettingrecord',
    };
</script>
<script lang="ts" setup>
    import { getMonth, getToday, getYesterday } from '@/utils';
    import { queryMerchantHomePage } from '@/api';
    import dayjs from 'dayjs';

    interface DateType {
        value: number;
        label: string;
        loading: boolean;
    }

    const props = defineProps<{
        merchantId: number | string;
    }>();

    const { t } = useI18n();

    const now = ref('--');

    const selectBtnIndex = ref(1);

    const dateOptions = ref<DateType[]>([
        {
            value: 1,
            label: t('今天'),
            loading: false,
        },
        {
            value: 2,
            label: t('昨天'),
            loading: false,
        },
        {
            value: 5,
            label: t('本月'),
            loading: false,
        },
        {
            value: 6,
            label: t('总计'),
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
            id: 'addMemberCount',
            title: t('新增代理会员数量'),
            text: t('统计时间内新增代理会员数量'),
            value: 0,
            unit: '',
            icon: 'ant-design:user-outlined',
            decimals: 0,
        },
        {
            id: 'addUnderMemberCount',
            title: t('新增直属会员数量'),
            text: t('统计时间内新增直属会员数量'),
            value: 0,
            unit: '',
            icon: 'ant-design:user-outlined',
            decimals: 0,
        },
        {
            id: 'activeMemberCount',
            title: t('下级代理活跃会员数量'),
            text: t('统计时间内下级代理活跃会员数量'),
            value: 0,
            unit: '',
            icon: 'ant-design:user-outlined',
            decimals: 0,
        },
        {
            id: 'activeUnderMemberCount',
            title: t('活跃直属会员数量'),
            text: t('统计时间内活跃直属会员数量'),
            value: 0,
            unit: '',
            icon: 'ant-design:user-outlined',
            decimals: 0,
        },
        {
            id: 'rechargeOrderCount',
            title: t('下级代理充值单数'),
            text: t('统计时间内下级代理充值单数'),
            value: 0,
            unit: '',
            icon: 'ant-design:money-collect-outlined',
            decimals: 0,
        },
        {
            id: 'rechargeOrderAmount',
            title: t('下级代理充值金额'),
            text: t('统计时间内下级代理充值金额'),
            value: 0,
            unit: '',
            icon: 'ant-design:money-collect-outlined',
        },
        {
            id: 'rechargeUnderOrderCount',
            title: t('下级直属充值单数'),
            text: t('统计时间内下级直属充值单数'),
            value: 0,
            unit: '',
            icon: 'ant-design:money-collect-outlined',
            decimals: 0,
        },
        {
            id: 'rechargeUnderOrderAmount',
            title: t('下级直属充值金额'),
            text: t('统计时间内下级直属充值金额'),
            value: 0,
            unit: '',
            icon: 'ant-design:money-collect-outlined',
        },

        {
            id: 'drawOrderCount',
            title: t('下级代理提款单数'),
            text: t('统计时间内下级代理提款单数'),
            value: 0,
            unit: '',
            icon: 'ant-design:money-collect-outlined',
            decimals: 0,
        },
        {
            id: 'drawOrderAmount',
            title: t('下级代理提款金额'),
            text: t('统计时间内下级代理提款金额'),
            value: 0,
            unit: '',
            icon: 'ant-design:money-collect-outlined',
        },

        {
            id: 'drawUnderOrderCount',
            title: t('直属会员提款单数'),
            text: t('统计时间内直属会员提款单数'),
            value: 0,
            unit: '',
            icon: 'ant-design:money-collect-outlined',
            decimals: 0,
        },
        {
            id: 'drawUnderOrderAmount',
            title: t('直属会员提款金额'),
            text: t('统计时间内直属会员提款金额'),
            value: 0,
            unit: '',
            icon: 'ant-design:money-collect-outlined',
        },

        {
            id: 'betAmount',
            title: t('下级代理投注金额'),
            text: t('统计时间内下级代理投注金额'),
            value: 0,
            unit: '',
            icon: 'ant-design:money-collect-outlined',
        },

        {
            id: 'betUnderAmount',
            title: t('直属会员投注金额'),
            text: t('统计时间内直属会员投注金额'),
            value: 0,
            unit: '',
            icon: 'ant-design:money-collect-outlined',
        },

        {
            id: 'memberWinLossAmount',
            title: t('下级代理输赢金额'),
            text: t('统计时间内下级代理输赢金额'),
            value: 0,
            unit: '',
            icon: 'ant-design:money-collect-outlined',
        },

        {
            id: 'memberUnderWinLossAmount',
            title: t('直属会员输赢金额'),
            text: t('统计时间内直属会员输赢金额'),
            value: 0,
            unit: '',
            icon: 'ant-design:money-collect-outlined',
        },

        {
            id: 'sendGameBetAmount',
            title: t('下级代理派发戏码(已领取状态)'),
            text: t('统计时间内下级代理派发戏码(已领取状态)'),
            value: 0,
            unit: '',
            icon: 'ant-design:money-collect-outlined',
        },

        {
            id: 'sendUnderGameBetAmount',
            title: t('直属会员派发戏码(已领取状态)'),
            text: t('统计时间内直属会员派发戏码(已领取状态)'),
            value: 0,
            unit: '',
            icon: 'ant-design:money-collect-outlined',
        },
        {
            id: 'settleAmount',
            title: t('直属会员结算总额'),
            text: t('统计时间内直属会员结算总额'),
            value: 0,
            unit: '',
            icon: 'ant-design:money-collect-outlined',
        },

        {
            id: 'grossProfitAmount',
            title: t('直属今日毛利1'),
            text: t('统计时间内直属今日毛利1'),
            value: 0,
            unit: '',
            icon: 'ant-design:money-collect-outlined',
        },

        {
            id: 'firstRechargeCount',
            title: t('直属会员日期首存人数'),
            text: t('统计时间内直属会员日期首存人数'),
            value: 0,
            unit: '',
            icon: 'ant-design:money-collect-outlined',
            decimals: 0,
        },
        {
            id: 'firstRechargeAmount',
            title: t('直属会员日期首存金额'),
            text: t('统计时间内直属会员日期首存金额'),
            value: 0,
            unit: '',
            icon: 'ant-design:money-collect-outlined',
        },
        {
            id: 'onlineCount',
            title: t('下级代理实时在线人数'),
            text: t('统计时间内下级代理实时在线人数'),
            value: 0,
            unit: '',
            icon: 'ant-design:money-collect-outlined',
            decimals: 0,
        },
        {
            id: 'onlineUnderCount',
            title: t('直属实时在线人数'),
            text: t('统计时间内直属实时在线人数'),
            value: 0,
            unit: '',
            icon: 'ant-design:money-collect-outlined',
            decimals: 0,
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
            params.value.searchStartTime = '';
            params.value.searchEndTime = '';
        }
        await getData();
        item.loading = false;
    };

    //获取统计数据
    const getData = async () => {
        params.value.merchantId = props.merchantId;
        try {
            const { datas } = await queryMerchantHomePage({
                params: params.value,
            });
            cardData.value.forEach((item: any) => {
                item.value = Number(datas[item.id]);
            });
            now.value = dayjs().format('YYYY-MM-DD HH:mm:ss');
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
    <div>
        <n-card class="rounded-10">
            <n-space justify="space-between">
                <div class="flex items-center h-100%">
                    <span class="text-16 font-bold">{{ $t('运营数据') }}</span>
                    <span class="ml-10 text-12 text-#aaaaaa">({{ $t('最后更新时间') }}：{{ now }})</span>
                </div>
                <div class="flex flex-wrap">
                    <n-button-group>
                        <n-button
                            ghost
                            :loading="item.loading"
                            :type="selectBtnIndex === item.value ? 'info' : undefined"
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
            </n-space>
        </n-card>
        <div class="flex flex-wrap mt-20 ml-10">
            <n-grid cols="s:1 m:2 l:4" responsive="screen" :x-gap="16" :y-gap="16">
                <n-grid-item v-for="item in cardData" :key="item.id">
                    <n-card class="rounded-10" size="small">
                        <div class="flex justify-between">
                            <n-tag :bordered="false" type="success">{{ item.title }}</n-tag>
                            <IconButton type="warning" icon="ant-design:exclamation-circle-outlined" :text="(item.text as string)" />
                        </div>
                        <div class="flex justify-between pt-12px">
                            <TheIcon :icon="item.icon" :size="25" />
                            <span class="text-20 font-700">
                                <n-number-animation :duration="1000" :from="0" :to="item.value" />
                            </span>
                        </div>
                    </n-card>
                </n-grid-item>
            </n-grid>
        </div>
    </div>
</template>

<style lang="scss" scoped></style>
