<!--
 * @Author: your name
 * @Date: 2024-08-06 19:46:53
 * @LastEditors: your name
 * @LastEditTime: 2024-08-07 14:05:56
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\activity\founding\components\redEnvelopeRainTemplate\components\ruleConfig.vue
-->
<script lang="tsx" setup>
    import { useCustomForm, useParams } from '@/hooks';

    interface Props {
        curItemdetail: any;
    }
    interface Emits {
        (e: 'update:data', val: any, val2: any): void;
    }

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();
    const { t } = useI18n();

    const PARAMS = {
        beginTipTime: '', //开始前时间提示 Pre-Start Time Alert
        delayTime: '', //红包雨延迟时长 Red Packet Rain Delay
        perRedPackCeilings: '', //每次可抢红包上限 Maximum number of red packets you can grab each time
        countDownSecond: '', //下发红包雨倒计时 Countdown to the next red packet rain
        redPackCeilings: '', //红包奖池上限 Red Packet Jackpot Limit
        auditMultiplier: '', //红包稽核倍数 Red Packet Audit Multiplier
        redPackRainTimes: [],
        vipConfigs: [],
    };

    const timeOptions = [
        '00',
        '01',
        '02',
        '03',
        '04',
        '05',
        '06',
        '07',
        '08',
        '09',
        '10',
        '11',
        '12',
        '13',
        '14',
        '15',
        '16',
        '17',
        '18',
        '19',
        '20',
        '21',
        '22',
        '23',
    ].map(v => {
        return {
            value: v + ':00',
            label: v + ':00',
        };
    });
    const { formRef, validate } = useCustomForm();
    const { params } = useParams<any>(PARAMS);

    const updateParentData = () => {
        const ruleData = {
            redPackRain: { ...params.value },
        };
        emit('update:data', ruleData, 'rule');
    };
    const generateParamsArray = () => {
        if (props) {
            for (const key in params.value) {
                params.value[key] = props.curItemdetail.redPackRain[key] || null;
            }

            params.value.redPackRainTimes = props.curItemdetail.redPackRain.redPackRainTimes;
            params.value.vipConfigs = props.curItemdetail.redPackRain.vipConfigs;
        }
    };

    watch(() => params.value, updateParentData, { deep: true });

    defineExpose({
        validate,
    });

    generateParamsArray();

    const plusHandle = () => {
        params.value.redPackRainTimes.push({
            dataStr: null, //日期 date
            times: null, //时间 times
        });
    };
    const minusHandle = (index: number) => {
        params.value.redPackRainTimes.splice(index, 1);
    };

    const changeValue = (val: any) => {
        timeOptions.filter((item: any) => {
            if (!val.includes(item.value) && val.length > 5) {
                item.disabled = true;
            } else {
                item.disabled = false;
            }
        });
    };
</script>

<template>
    <n-card class="flex-1 p-5 max-w-100% h-100%">
        <CustomForm ref="formRef" :model="params" label-width="140">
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
                            {{ $t('yuan') }}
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
                <n-space justify="vertical">
                    <n-input-group v-for="(item, index) in params.redPackRainTimes" :key="index">
                        <n-form-item
                            :path="`redPackRainTimes.${index}.dataStr`"
                            :rule="{
                                required: true,
                                message: $t('please_enter'),
                                trigger: ['change', 'blur'],
                            }">
                            <n-date-picker v-model:formatted-value="item.dataStr" value-format="yyyy-MM-dd" type="date" class="w-160" />
                        </n-form-item>
                        <n-form-item
                            :path="`redPackRainTimes.${index}.times`"
                            :rule="{
                                type: 'array',
                                required: true,
                                message: $t('please_enter'),
                                trigger: ['change', 'blur'],
                            }">
                            <n-select v-model:value="item.times" multiple :options="timeOptions" class="w-490" @update:value="changeValue" />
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
                        <td style="text-align: center" class="w-180">L{{ item.vipLevel }}</td>
                        <td style="text-align: center">
                            <n-input-number v-model:value="item.minAmount" :min="0" :show-button="false" />
                        </td>
                        <td style="text-align: center">
                            <n-input v-model:value="item.maxAmount" />
                        </td>
                        <td style="text-align: center"><n-input-number v-model:value="item.maxCount" :min="0" :show-button="false" /></td>
                        <td style="text-align: center"><n-input-number v-model:value="item.winRatio" :min="0" :show-button="false" /></td>
                    </tr>
                </tbody>
            </n-table>
        </CustomForm>
    </n-card>
</template>
