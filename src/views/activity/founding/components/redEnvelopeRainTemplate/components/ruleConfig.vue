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
                    :label="$t('开始前提示时间')"
                    :required="true"
                    path="beginTipTime"
                    :rule="{
                        required: true,
                        message: t('请输入'),
                        trigger: ['blur', 'input'],
                        type: 'number',
                    }">
                    <n-input-number v-model:value="params.beginTipTime" :showButton="false" class="w-160" min="0">
                        <template #suffix>
                            {{ $t('分钟') }}
                        </template>
                    </n-input-number>
                </n-form-item>
                <n-form-item
                    :label="$t('红包雨延迟时长')"
                    :required="true"
                    path="delayTime"
                    :rule="{
                        required: true,
                        message: t('请输入'),
                        trigger: ['blur', 'input'],
                        type: 'number',
                    }">
                    <n-input-number v-model:value="params.delayTime" :showButton="false" min="0" class="w-160">
                        <template #suffix>
                            {{ $t('分钟') }}
                        </template>
                    </n-input-number>
                </n-form-item>
                <n-form-item
                    :label="$t('每次可抢红包上限')"
                    :required="true"
                    path="perRedPackCeilings"
                    :rule="{
                        required: true,
                        message: t('请输入'),
                        trigger: ['blur', 'input'],
                        type: 'number',
                    }">
                    <n-input-number v-model:value="params.perRedPackCeilings" :showButton="false" min="0" class="w-160">
                        <template #suffix>
                            {{ $t('个') }}
                        </template>
                    </n-input-number>
                </n-form-item>
                <n-form-item
                    :label="$t('下发红包雨倒计时')"
                    :required="true"
                    path="countDownSecond"
                    :rule="{
                        required: true,
                        message: t('请输入'),
                        trigger: ['blur', 'input'],
                        type: 'number',
                    }">
                    <n-input-number v-model:value="params.countDownSecond" :showButton="false" min="0" class="w-160">
                        <template #suffix>
                            {{ $t('秒') }}
                        </template>
                    </n-input-number>
                </n-form-item>
                <n-form-item
                    :label="$t('红包奖池上限')"
                    :required="true"
                    path="redPackCeilings"
                    :rule="{
                        required: true,
                        message: t('请输入'),
                        trigger: ['blur', 'input'],
                        type: 'number',
                    }">
                    <n-input-number v-model:value="params.redPackCeilings" :showButton="false" min="0" class="w-160">
                        <template #suffix>
                            {{ $t('元') }}
                        </template>
                    </n-input-number>
                </n-form-item>
                <n-form-item
                    :label="$t('红包稽核倍数')"
                    :required="true"
                    path="auditMultiplier"
                    :rule="{
                        required: true,
                        message: t('请输入'),
                        trigger: ['blur', 'input'],
                        type: 'number',
                    }">
                    <n-input-number v-model:value="params.auditMultiplier" :showButton="false" min="0" class="w-160">
                        <template #suffix>
                            {{ $t('倍') }}
                        </template>
                    </n-input-number>
                </n-form-item>
            </n-space>

            <n-form-item :label="$t('红包雨时间设置')" :show-feedback="false" required>
                <n-space justify="vertical">
                    <n-input-group v-for="(item, index) in params.redPackRainTimes" :key="index">
                        <n-form-item
                            :path="`redPackRainTimes.${index}.dataStr`"
                            :rule="{
                                required: true,
                                message: $t('请输入'),
                                trigger: ['change', 'blur'],
                            }">
                            <n-date-picker v-model:formatted-value="item.dataStr" value-format="yyyy-MM-dd" type="date" class="w-160" />
                        </n-form-item>
                        <n-form-item
                            :path="`redPackRainTimes.${index}.times`"
                            :rule="{
                                type: 'array',
                                required: true,
                                message: $t('请输入'),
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
            <n-divider title-placement="left">{{ $t('红包金额奖项设置') }}</n-divider>
            <n-table :single-column="false" :single-line="false">
                <thead>
                    <tr>
                        <th style="text-align: center" class="w-60">{{ $t('序号') }}</th>
                        <th style="text-align: center" class="w-180">{{ $t('抢红包等级') }}</th>
                        <th style="text-align: center">{{ $t('最小金额') }}</th>
                        <th style="text-align: center">{{ $t('最大金额') }}</th>
                        <th style="text-align: center">{{ $t('最大数量') }}</th>
                        <th style="text-align: center">{{ $t('中奖概率') }}</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="(item, index) in params.vipConfigs" :key="index">
                        <td style="text-align: center" class="w-60">{{ item.index }}</td>
                        <td style="text-align: center" class="w-180">L{{ item.vipLevel }}</td>
                        <td style="text-align: center">
                            <n-input v-model:value="item.minAmount" />
                        </td>
                        <td style="text-align: center">
                            <n-input v-model:value="item.maxAmount" />
                        </td>
                        <td style="text-align: center"><n-input v-model:value="item.maxCount" /></td>
                        <td style="text-align: center"><n-input v-model:value="item.winRatio" /></td>
                    </tr>
                </tbody>
            </n-table>
        </CustomForm>
    </n-card>
</template>
