<script lang="ts">
    export default {
        name: 'bettingrecord',
    };
</script>
<script lang="ts" setup>
    import GradientBg from './GradientBg.vue';
    import { getToday, getYesterday, getMonth } from '@/utils';

    interface DateType {
        text: string;
        loading: boolean;
    }

    const { t } = useI18n();

    const selectBtnIndex = ref(0);

    const CONCANT_NUM = ['depositNumber', 'withdrawNumber'];

    const DATE_TYPE = ref<DateType[]>([
        {
            text: t('今天'),
            loading: false,
        },
        {
            text: t('昨天'),
            loading: false,
        },
        {
            text: t('本月'),
            loading: false,
        },
        {
            text: t('总计'),
            loading: false,
        },
    ]);

    interface CardData {
        id: string;
        title: string;
        value: number;
        unit: string;
        colors: [string, string];
        icon: string;
        concatnum?: string;
        decimals?: number;
    }

    const cardData: CardData[] = [
        {
            id: 'playerNum',
            title: t('新增玩家'),
            value: 1000000,
            unit: '',
            colors: ['#ec4786', '#b955a4'],
            icon: 'ant-design:contacts-twotone',
            decimals: 0,
        },
        {
            id: 'betNum',
            title: t('投注玩家'),
            value: 234567.89,
            unit: '',
            colors: ['#865ec0', '#5144b4'],
            icon: 'ant-design:contacts-twotone',
            decimals: 0,
        },
        {
            id: 'betAmount',
            title: t('充值单数/金额'),
            value: 666666,
            unit: '',
            colors: ['#56cdf3', '#719de3'],
            icon: 'ant-design:money-collect-outlined',
        },
        {
            id: 'depositNumber',
            title: t('提款单数/金额/金额'),
            value: 999999,
            unit: '',
            colors: ['#CE9FFC', '#7367F0'],
            icon: 'ant-design:money-collect-outlined',
        },
        {
            id: 'withdrawNumber',
            title: t('投注金额'),
            value: 999999,
            unit: '',
            colors: ['#97ABFF', '#123597'],
            icon: 'ant-design:money-collect-outlined',
        },
        {
            id: 'winLoss',
            title: t('平台输赢'),
            value: 999999,
            unit: '',
            colors: ['#fcbc25', '#f68057'],
            icon: 'ant-design:money-collect-outlined',
        },
        {
            id: 'receiveWashCodeAmount',
            title: t('派发洗码'),
            value: 999999,
            unit: '',
            colors: ['#FF7AF5', '#513162'],
            icon: 'ant-design:money-collect-outlined',
        },
        {
            id: 'receiveWashCodeAmount',
            title: t('代理佣金'),
            value: 999999,
            unit: '',
            colors: ['#FF7AF5', '#513162'],
            icon: 'ant-design:money-collect-outlined',
        },
        {
            id: 'receiveWashCodeAmount',
            title: t('人人代佣金'),
            value: 999999,
            unit: '',
            colors: ['#FF7AF5', '#513162'],
            icon: 'ant-design:money-collect-outlined',
        },
        {
            id: 'receiveWashCodeAmount',
            title: t('收取提款手续费'),
            value: 999999,
            unit: '',
            colors: ['#FF7AF5', '#513162'],
            icon: 'ant-design:money-collect-outlined',
        },
        {
            id: 'receiveWashCodeAmount',
            title: t('毛利1'),
            value: 999999,
            unit: '',
            colors: ['#FF7AF5', '#513162'],
            icon: 'ant-design:money-collect-outlined',
        },
        {
            id: 'receiveWashCodeAmount',
            title: t('毛利2'),
            value: 999999,
            unit: '',
            colors: ['#FF7AF5', '#513162'],
            icon: 'ant-design:money-collect-outlined',
        },
        {
            id: 'receiveWashCodeAmount',
            title: t('红利'),
            value: 999999,
            unit: '',
            colors: ['#FF7AF5', '#513162'],
            icon: 'ant-design:money-collect-outlined',
        },
        {
            id: 'receiveWashCodeAmount',
            title: t('首存人数/金额'),
            value: 999999,
            unit: '',
            colors: ['#FF7AF5', '#513162'],
            icon: 'ant-design:money-collect-outlined',
        },
        {
            id: 'receiveWashCodeAmount',
            title: t('实时在线人数'),
            value: 999999,
            unit: '',
            colors: ['#FF7AF5', '#513162'],
            icon: 'ant-design:money-collect-outlined',
        },
    ];

    const params = ref({
        currencyId: 4,
        merchantId: 0,
        start: getToday().startDate,
        end: getToday().endDate,
    });

    const getDay = (Fun: typeof getToday) => {
        params.value.start = Fun().startDate;
        params.value.end = Fun().endDate;
    };

    const selectDateType = async (item: DateType, index: number) => {
        if (selectBtnIndex.value === index) return;
        selectBtnIndex.value = index;
        item.loading = true;
        index === 0 ? getDay(getToday) : index === 1 ? getDay(getYesterday) : getDay(getMonth);
        try {
            // await _getOperationalData();
            item.loading = false;
        } catch (error) {
            item.loading = false;
        }
    };
</script>

<template>
    <div>
        <n-card class="rounded-10">
            <n-space justify="space-between">
                <div class="flex items-center h-100%">
                    <span class="text-16 font-bold">{{ $t('运营数据') }}</span>
                    <span class="ml-10">({{ $t('最后更新时间') }} 00:00:00)</span>
                </div>
                <div class="flex flex-wrap">
                    <n-button-group>
                        <n-button
                            ghost
                            :loading="item.loading"
                            :type="selectBtnIndex === index ? 'info' : undefined"
                            v-for="(item, index) of DATE_TYPE"
                            :key="index"
                            @click="selectDateType(item, index)">
                            <template #icon>
                                <icon-ant-design:carry-out-outlined />
                            </template>
                            {{ item.text }}
                        </n-button>
                    </n-button-group>
                </div>
            </n-space>
        </n-card>
        <div class="flex flex-wrap mt-20 ml-10">
            <n-grid cols="s:1 m:2 l:4" responsive="screen" :x-gap="16" :y-gap="16">
                <n-grid-item v-for="item in cardData" :key="item.id">
                    <gradient-bg :start-color="item.colors[0]" :end-color="item.colors[1]">
                        <h3 class="text-16px">{{ item.title }}</h3>
                        <div class="flex justify-between pt-12px">
                            <TheIcon :icon="item.icon" :size="25" />
                            <template v-if="CONCANT_NUM.includes(item.id)">
                                <div class="flex items-center text-24">
                                    <Countto :prefix="item.unit" :start-value="0" :end-value="0" :duration="500" />
                                    <Countto :prefix="item.unit" :start-value="0" :end-value="0" :duration="500" />
                                </div>
                            </template>
                            <template v-else>
                                <Countto
                                    class="text-24"
                                    :prefix="item.unit"
                                    :start-value="0"
                                    :decimals="item.decimals"
                                    :end-value="0"
                                    :duration="500" />
                            </template>
                        </div>
                    </gradient-bg>
                </n-grid-item>
            </n-grid>
        </div>
    </div>
</template>

<style lang="scss" scoped></style>
