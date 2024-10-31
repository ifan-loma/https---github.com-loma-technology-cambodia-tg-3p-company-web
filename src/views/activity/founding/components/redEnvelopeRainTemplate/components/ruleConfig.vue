<script lang="tsx" setup>
    import { useParams } from '@/hooks';
    import { useUserStore } from '@/store';
    import { cloneDeep } from 'lodash-es';

    const merchantInfo = computed(() => useUserStore().getMechantInfo) as any;
    interface Props {
        levelList: any;
        curItemdetail: any;
    }
    interface Emits {
        (e: 'update:data', val: any, val2: any): void;
        (e: 'ruleFormRefValidateResult', val: any): void;
    }

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();
    const { t } = useI18n();

    const PARAMS = {
        beginTipTime: undefined, //开始前时间提示 Pre-Start Time Alert
        delayTime: undefined, //红包雨延迟时长 Red Packet Rain Delay
        perRedPackCeilings: undefined, //每次可抢红包上限 Maximum number of red packets you can grab each time
        countDownSecond: undefined, //下发红包雨倒计时 Countdown to the next red packet rain
        redPackCeilings: undefined, //红包奖池上限 Red Packet Jackpot Limit
        auditMultiplier: undefined, //红包稽核倍数 Red Packet Audit Multiplier
        redPackRainTimes: [],
        vipConfigs: [],
    };

    const timeOptions = [
        {
            label: '00:00',
            value: '00:00',
            disabled: false,
        },
        {
            label: '01:00',
            value: '01:00',
            disabled: false,
        },
        {
            label: '02:00',
            value: '02:00',
            disabled: false,
        },
        {
            label: '03:00',
            value: '03:00',
            disabled: false,
        },
        {
            label: '04:00',
            value: '04:00',
            disabled: false,
        },
        {
            label: '05:00',
            value: '05:00',
            disabled: false,
        },
        {
            label: '06:00',
            value: '06:00',
            disabled: false,
        },
        {
            label: '07:00',
            value: '07:00',
            disabled: false,
        },
        {
            label: '08:00',
            value: '08:00',
            disabled: false,
        },
        {
            label: '09:00',
            value: '09:00',
            disabled: false,
        },
        {
            label: '10:00',
            value: '10:00',
            disabled: false,
        },
        {
            label: '11:00',
            value: '11:00',
            disabled: false,
        },
        {
            label: '12:00',
            value: '12:00',
            disabled: false,
        },
        {
            label: '13:00',
            value: '13:00',
            disabled: false,
        },
        {
            label: '14:00',
            value: '14:00',
            disabled: false,
        },
        {
            label: '15:00',
            value: '15:00',
            disabled: false,
        },
        {
            label: '16:00',
            value: '16:00',
            disabled: false,
        },
        {
            label: '17:00',
            value: '17:00',
            disabled: false,
        },
        {
            label: '18:00',
            value: '18:00',
            disabled: false,
        },
        {
            label: '19:00',
            value: '19:00',
            disabled: false,
        },
        {
            label: '20:00',
            value: '20:00',
            disabled: false,
        },
        {
            label: '21:00',
            value: '21:00',
            disabled: false,
        },
        {
            label: '22:00',
            value: '22:00',
            disabled: false,
        },
        {
            label: '23:00',
            value: '23:00',
            disabled: false,
        },
    ];

    const formRef = ref<any>(null);
    const { params } = useParams<any>(PARAMS);
    const timeOptionsArray = reactive<any[]>([]);

    const updateParentData = () => {
        const ruleData = {
            redPackRain: { ...params.value },
        };
        emit('update:data', ruleData, 'rule');
        exposeFormRefValidateResult();
    };
    const generateParamsArray = () => {
        for (const key in params.value) {
            params.value[key] = props.curItemdetail.redPackRain[key] || null;
        }
        props.curItemdetail.redPackRain.redPackRainTimes.length &&
            props.curItemdetail.redPackRain.redPackRainTimes.forEach((item: any) => {
                if (item.times !== null) {
                    if (item.times.length > 5) {
                        timeOptions.map((i: any) => {
                            if (item.times?.includes(i.value)) {
                                i.disabled = false;
                            } else {
                                i.disabled = true;
                            }
                        });
                    } else {
                        timeOptions.map((i: any) => {
                            i.disabled = false;
                        });
                    }

                    timeOptionsArray.push(cloneDeep(timeOptions));
                } else {
                    timeOptionsArray.push(cloneDeep(timeOptions));
                }
            });

        params.value.redPackRainTimes = props.curItemdetail.redPackRain.redPackRainTimes;
        params.value.vipConfigs = props.curItemdetail.redPackRain.vipConfigs;
    };

    watch(() => params.value, updateParentData, { deep: true });

    const plusHandle = () => {
        timeOptionsArray.push(
            timeOptions.map((item: any) => {
                return {
                    disabled: false,
                    label: item.label,
                    value: item.value,
                };
            }),
        );
        params.value.redPackRainTimes.push({
            dataStr: null, //日期 date
            times: null, //时间 times
        });
    };
    const minusHandle = (index: number) => {
        timeOptionsArray.splice(index, 1);
        params.value.redPackRainTimes.splice(index, 1);
    };

    const changeValue = (val: any, index: number) => {
        params.value.redPackRainTimes[index].times.sort((a: any, b: any) => Number(a.split(':')[0]) - Number(b.split(':')[0]));
        timeOptionsArray[index].map((item: any) => {
            if (!val.includes(item.value) && val.length > 5) {
                item.disabled = true;
            } else {
                item.disabled = false;
            }
        });
    };

    const dateDisabled = (ts: number, de: any, index: number) => {
        const date = de.year + '-' + (de.month + 1 < 10 ? '0' + (de.month + 1) : de.month + 1) + '-' + (de.date < 10 ? '0' + de.date : de.date);
        const date2 = params.value.redPackRainTimes && params.value.redPackRainTimes.filter((v: any) => v.dataStr === date)[0]?.dataStr;
        return date === date2 && params.value.redPackRainTimes[index].dataStr !== date;
    };
    onMounted(() => {
        generateParamsArray();
    });

    const exposeFormRefValidateResult = async () => {
        await formRef.value?.validate((valid: any) => {
            emit('ruleFormRefValidateResult', {
                validResult: !valid, //表单验证结果
                typeKey: 'rule', //对应组件的标识
            });
        });
    };

    defineExpose({
        exposeFormRefValidateResult,
    });
</script>

<template>
    <n-card>
        <n-form ref="formRef" :model="params" label-width="140">
            <n-space>
                <n-form-item
                    :label="$t('prompt_time')"
                    :required="true"
                    path="beginTipTime"
                    :rule="{
                        required: true,
                        message: t('please_enter'),
                        trigger: ['blur', 'input'],
                        type: 'number',
                    }">
                    <n-input-number v-model:value="params.beginTipTime" :showButton="false" class="w-160" min="0">
                        <template #suffix>
                            {{ $t('minutes') }}
                        </template>
                    </n-input-number>
                </n-form-item>
                <n-form-item
                    :label="$t('red_envelope_rain_delay')"
                    :required="true"
                    path="delayTime"
                    :rule="{
                        required: true,
                        message: t('please_enter'),
                        trigger: ['blur', 'input'],
                        type: 'number',
                    }">
                    <n-input-number v-model:value="params.delayTime" :showButton="false" min="0" class="w-160">
                        <template #suffix>
                            {{ $t('minutes') }}
                        </template>
                    </n-input-number>
                </n-form-item>
                <n-form-item
                    :label="$t('maximum_limit')"
                    :required="true"
                    path="perRedPackCeilings"
                    :rule="{
                        required: true,
                        message: t('please_enter'),
                        trigger: ['blur', 'input'],
                        type: 'number',
                    }">
                    <n-input-number v-model:value="params.perRedPackCeilings" :showButton="false" min="0" class="w-160">
                        <template #suffix>
                            {{ $t('pieces') }}
                        </template>
                    </n-input-number>
                </n-form-item>
                <n-form-item
                    :label="$t('countdown_for')"
                    :required="true"
                    path="countDownSecond"
                    :rule="{
                        required: true,
                        message: t('please_enter'),
                        trigger: ['blur', 'input'],
                        type: 'number',
                    }">
                    <n-input-number v-model:value="params.countDownSecond" :showButton="false" min="0" class="w-160">
                        <template #suffix>
                            {{ $t('seconds') }}
                        </template>
                    </n-input-number>
                </n-form-item>
                <n-form-item
                    :label="$t('red_envelope_prize')"
                    :required="true"
                    path="redPackCeilings"
                    :rule="{
                        required: true,
                        message: t('please_enter'),
                        trigger: ['blur', 'input'],
                        type: 'number',
                    }">
                    <n-input-number v-model:value="params.redPackCeilings" :showButton="false" min="0" class="w-160">
                        <template #suffix>
                            {{ merchantInfo.symbol }}
                        </template>
                    </n-input-number>
                </n-form-item>
                <n-form-item
                    :label="$t('red_envelope_audit')"
                    :required="true"
                    path="auditMultiplier"
                    :rule="{
                        required: true,
                        message: t('please_enter'),
                        trigger: ['blur', 'input'],
                        type: 'number',
                    }">
                    <n-input-number v-model:value="params.auditMultiplier" :showButton="false" min="0" class="w-160">
                        <template #suffix>
                            {{ $t('times') }}
                        </template>
                    </n-input-number>
                </n-form-item>
            </n-space>

            <n-form-item :label="$t('red_envelope_rain')" :show-feedback="false" required>
                <n-space justify="vertical" :size="[0, 0]">
                    <n-input-group v-for="(item, index) in params.redPackRainTimes" :key="index">
                        <n-form-item
                            class="block"
                            :path="`redPackRainTimes.${index}.dataStr`"
                            :rule="{
                                required: true,
                                message: $t('please_enter'),
                                trigger: ['change', 'blur'],
                            }">
                            <n-date-picker
                                v-model:formatted-value="item.dataStr"
                                :is-date-disabled="(ts:any, de:any) => dateDisabled(ts, de, index)"
                                value-format="yyyy-MM-dd"
                                type="date"
                                class="w-160" />
                        </n-form-item>
                        <n-form-item
                            class="block"
                            :path="`redPackRainTimes.${index}.times`"
                            :rule="{
                                type: 'array',
                                required: true,
                                message: $t('please_enter'),
                                trigger: ['change', 'blur'],
                            }">
                            <n-select
                                v-model:value="item.times"
                                multiple
                                :options="timeOptionsArray[index]"
                                class="w-490"
                                @update:value="(val:any)=>{changeValue(val,index)}" />
                            <n-button v-if="params.redPackRainTimes.length > 1" @click="minusHandle(index)">
                                <template #icon>
                                    <TheIcon icon="ant-design:delete-outlined" class="text-red" />
                                </template>
                            </n-button>
                            <n-button v-if="index === params.redPackRainTimes.length - 1" @click="plusHandle">
                                <template #icon>
                                    <TheIcon icon="ant-design:plus-outlined" class="text-blue-500" />
                                </template>
                            </n-button>
                        </n-form-item>
                    </n-input-group>
                </n-space>
            </n-form-item>
            <n-divider title-placement="left">{{ $t('red_envelope_amount') }}</n-divider>
            <n-table :single-column="false" :single-line="false">
                <thead>
                    <tr>
                        <th style="text-align: center" class="w-60">{{ $t('serial_number') }}</th>
                        <th style="text-align: center" class="w-180">{{ $t('red_envelope') }}</th>
                        <th style="text-align: center">{{ $t('minimum_amount') }}</th>
                        <th style="text-align: center">{{ $t('maximum_amount') }}</th>
                        <th style="text-align: center">{{ $t('maximum_quantity') }}</th>
                        <th style="text-align: center">{{ $t('winning_probability') }}</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="(item, index) in params.vipConfigs" :key="index">
                        <td style="text-align: center" class="w-60">{{ item.index }}</td>
                        <td style="text-align: center" class="w-180">L{{ item.vipLevelName }}</td>
                        <td style="text-align: center">
                            <n-input-number v-model:value="item.minAmount" :min="0" :show-button="false" />
                        </td>
                        <td style="text-align: center">
                            <n-input-number v-model:value="item.maxAmount" :min="0" :show-button="false" />
                        </td>
                        <td style="text-align: center"><n-input-number v-model:value="item.maxCount" :min="0" :show-button="false" /></td>
                        <td style="text-align: center"><n-input-number v-model:value="item.winRatio" :min="0" :show-button="false" /></td>
                    </tr>
                </tbody>
            </n-table>
        </n-form>
    </n-card>
</template>
