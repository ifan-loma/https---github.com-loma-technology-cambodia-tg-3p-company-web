<script lang="ts" setup>
    import { type ECOption, useEcharts } from '@/hooks/useEcharts';

    import { getToday } from '@/utils';

    import dayjs from 'dayjs';

    const dateValue = ref(new Date().getTime());

    const { t, locale } = useI18n();

    const TYPE_OPTIONS = [
        {
            label: t('日'),
            value: 0,
        },
        {
            label: t('月'),
            value: 1,
        },
    ];

    const TREND_TYPE_OPTIONS = [
        {
            label: t('新增会员'),
            value: 0,
        },
        {
            label: t('投注金额'),
            value: 1,
        },
        {
            label: t('平台输赢'),
            value: 2,
        },
        {
            label: t('充值金额'),
            value: 3,
        },
    ];

    const params = ref({
        currencyId: 4,
        trendType: 0,
        date: getToday().endDate,
        type: 0,
    });

    const betlineOptions = ref<ECOption>({
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'cross',
                label: {
                    backgroundColor: '#6a7985',
                },
            },
        },
        legend: {
            data: [t('投注人数'), t('新增会员')],
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            containLabel: true,
        },
        xAxis: [
            {
                type: 'category',
                boundaryGap: false,
                data: [],
            },
        ],
        yAxis: [
            {
                type: 'value',
                minInterval: 1,
                boundaryGap: [0, 0.1],
            },
        ],
        series: [
            {
                color: '#26deca',
                name: t('新增会员'),
                type: 'line',
                smooth: true,
                areaStyle: {
                    color: {
                        type: 'linear',
                        x: 0,
                        y: 0,
                        x2: 0,
                        y2: 1,
                        colorStops: [
                            {
                                offset: 0.25,
                                color: '#8e9dff',
                            },
                            {
                                offset: 1,
                                color: '#fff',
                            },
                        ],
                    },
                },
                emphasis: {
                    focus: 'series',
                },
                data: [],
            },
            {
                color: '#8e9dff',
                name: t('投注人数'),
                type: 'line',
                smooth: true,
                areaStyle: {
                    color: {
                        type: 'linear',
                        x: 0,
                        y: 0,
                        x2: 0,
                        y2: 1,
                        colorStops: [
                            {
                                offset: 0.25,
                                color: '#26deca',
                            },
                            {
                                offset: 1,
                                color: '#fff',
                            },
                        ],
                    },
                },
                emphasis: {
                    focus: 'series',
                },
                data: [],
            },
        ],
    }) as Ref<ECOption>;

    const { domRef: betlineRef } = useEcharts(betlineOptions);

    const updatevalue = (v: string) => {
        params.value.date = v + ' 23:59:59';
        // _getTtrend();
    };

    const updatemonthvalue = (v: string) => {
        const date = dayjs(v);
        const lastDayOfMonth = date.endOf('month').date();
        params.value.date = v + '-' + lastDayOfMonth + ' 23:59:59';
        // _getTtrend();
    };
</script>

<template>
    <div>
        <n-card class="rounded-10 mt-20">
            <n-space justify="space-between">
                <div class="flex items-center h-100%">
                    <span class="text-16 font-bold">{{ $t('数据走势') }}</span>
                    <span class="ml-10"></span>
                </div>
                <div class="flex flex-wrap">
                    <div class="flex items-center mr-20">
                        <n-select class="w-200 ml-20" v-model:value="params.trendType" :options="TREND_TYPE_OPTIONS" />
                    </div>
                    <div class="flex items-center">
                        <n-select class="w-200 ml-20" v-model:value="params.type" :options="TYPE_OPTIONS" />
                    </div>
                    <div class="flex items-center ml-20">
                        <n-date-picker
                            v-if="params.type === 0"
                            v-model:value="dateValue"
                            type="date"
                            :locales="locale"
                            @update:formatted-value="updatevalue"
                            format="yyyy-MM-dd"
                            :actions="null"></n-date-picker>
                        <n-date-picker v-else v-model:value="dateValue" type="month" @update:formatted-value="updatemonthvalue" format="yyyy-MM" />
                    </div>
                </div>
            </n-space>
        </n-card>
        <n-grid class="mt-10" :x-gap="16" :y-gap="16" :item-responsive="true">
            <n-grid-item span="0:24 640:24 1024:24">
                <n-card :bordered="false" class="rounded-16px shadow-sm">
                    <div class="flex w-full h-360px">
                        <div class="flex-1 overflow-hidden h-full">
                            <div ref="betlineRef" class="wh-full"></div>
                        </div>
                    </div>
                </n-card>
            </n-grid-item>
        </n-grid>
    </div>
</template>

<style lang="scss" scoped></style>
