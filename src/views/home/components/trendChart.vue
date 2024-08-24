<script lang="ts" setup>
    import { queryMerchantHomeDataTrend } from '@/api';
    import { useEcharts, type ECOption } from '@/hooks/useEcharts';
    import dayjs from 'dayjs';

    const props = defineProps<{
        merchantId: number | string;
    }>();

    const params = ref<any>({
        searchEndTime: '', //查询结束时间,当前时间(日格式:yyyy-MM-dd 月格式:yyyy-MM)
        searchTimeType: 1, //走势时间类型(1-日 2-月),默认值 = 1
        merchantId: '',
    });

    const { t, locale } = useI18n();

    const searchEndTime = ref(new Date().getTime());

    const TYPE_OPTIONS = [
        {
            label: t('日'),
            value: 1,
        },
        {
            label: t('月'),
            value: 2,
        },
    ];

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
        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            containLabel: true,
        },
        legend: {
            data: [t('新增会员'), t('投注金额'), t('平台输赢'), t('充值金额')],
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
                name: t('投注金额'),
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
                name: t('平台输赢'),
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
                name: t('充值金额'),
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
        params.value.merchantId = props.merchantId;
        if (betlineOptions.value.xAxis) {
            betlineOptions.value.xAxis[0].data = [];
        }

        if (betlineOptions.value.series) {
            betlineOptions.value.series[0].data = [];
        }
        const { datas } = await queryMerchantHomeDataTrend({
            params: params.value,
        });
        for (let i in datas.rechargeAmountMap) {
            betlineOptions.value.xAxis?.[0].data.push(i);
            betlineOptions.value.series?.[0].data.push(datas.rechargeAmountMap[i]);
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
        <n-card class="rounded-10 mt-10" size="small">
            <n-space justify="space-between">
                <div class="flex items-center h-100%">
                    <span class="text-16 font-bold">{{ $t('数据走势') }}</span>
                    <span class="ml-10"></span>
                </div>
                <div class="flex flex-wrap">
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
