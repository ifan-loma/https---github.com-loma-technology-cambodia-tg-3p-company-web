<script lang="tsx" setup>
    import { queryMerchantHomeDataTrend } from '@/api';
    import { useEcharts, type ECOption } from '@/hooks/useEcharts';
    import dayjs from 'dayjs';

    const params = ref<any>({
        searchEndTime: '', //查询结束时间,当前时间(日格式:yyyy-MM-dd 月格式:yyyy-MM)
        searchTimeType: 1, //走势时间类型(1-日 2-月),默认值 = 1
    });

    const { t, locale } = useI18n();

    const searchEndTime = ref(new Date().getTime());

    const TYPE_OPTIONS = [
        {
            label: t('day'),
            value: 1,
        },
        {
            label: t('month'),
            value: 2,
        },
    ];

    const betlineOptions = ref<ECOption>({
        title: {
            name: 123,
        },
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'cross',
                label: {
                    backgroundColor: '#6a7985',
                },
            },
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            containLabel: true,
        },
        legend: {
            data: [t('new_members'), t('betting_amount'), t('platform_win/loss'), t('recharge_amount')],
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
                name: t('new_members'),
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
                name: t('betting_amount'),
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
                name: t('platform_win/loss'),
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
                name: t('recharge_amount'),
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
        ],
    }) as Ref<ECOption>;

    const { domRef: betlineRef } = useEcharts(betlineOptions);

    const updatevalue = (v: string) => {
        params.value.searchEndTime = v;
        getData();
    };

    const updatemonthvalue = (v: string) => {
        params.value.searchEndTime = v;
        getData();
    };

    const timeTypeChange = (val: any) => {
        params.value.searchTimeType = val;
        if (val === 1) {
            params.value.searchEndTime = dayjs(searchEndTime.value).format('YYYY-MM-DD');
        } else {
            params.value.searchEndTime = dayjs(searchEndTime.value).format('YYYY-MM');
        }
        getData();
    };

    const getData = async () => {
        if (betlineOptions.value.xAxis) {
            betlineOptions.value.xAxis[0].data = [];
        }

        if (betlineOptions.value.series) {
            betlineOptions.value.series[0].data = [];
            betlineOptions.value.series[1].data = [];
            betlineOptions.value.series[2].data = [];
            betlineOptions.value.series[3].data = [];
        }
        try {
            const { datas } = await queryMerchantHomeDataTrend({
                params: params.value,
            });

            Object.keys(datas.rechargeAmountMap)
                .sort((a: any, b: any) => Date.parse(a) - Date.parse(b))
                .forEach((key: any) => {
                    betlineOptions.value.xAxis?.[0].data.push(key);
                    betlineOptions.value.series?.[0].data.push(datas.addMemberCountMap[key]);
                    betlineOptions.value.series?.[1].data.push(datas.betAmountMap[key]);
                    betlineOptions.value.series?.[2].data.push(datas.platWinLossAmountMap[key]);
                    betlineOptions.value.series?.[3].data.push(datas.rechargeAmountMap[key]);
                });
        } catch (err) {}
    };

    onMounted(() => {
        params.value.searchEndTime = dayjs(searchEndTime.value).format('YYYY-MM-DD');
        getData();
    });

    defineExpose({
        getData,
    });
</script>

<template>
    <n-list bordered class="mt-15 bg-light-100">
        <template #header>
            <div class="flex justify-between items-center">
                <n-button text type="primary" class="font-700 text-16">
                    <template #icon>
                        <TheIcon icon="hugeicons:chart-line-data-01"></TheIcon>
                    </template>
                    {{ $t('data_trend') }}
                </n-button>

                <div>
                    <n-input-group>
                        <n-select class="w-80" v-model:value="params.searchTimeType" :options="TYPE_OPTIONS" @update:value="timeTypeChange" />
                        <n-date-picker
                            v-if="params.searchTimeType === 1"
                            v-model:value="searchEndTime"
                            type="date"
                            :locales="locale"
                            @update:formatted-value="updatevalue"
                            format="yyyy-MM-dd"
                            :actions="null"
                            class="w-140"></n-date-picker>
                        <n-date-picker
                            class="w-140"
                            v-else
                            v-model:value="searchEndTime"
                            type="month"
                            @update:formatted-value="updatemonthvalue"
                            format="yyyy-MM" />
                    </n-input-group>
                </div>
            </div>
        </template>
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
    </n-list>
</template>
