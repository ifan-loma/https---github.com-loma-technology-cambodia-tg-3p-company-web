/** 流水活动 */
<script lang="tsx" setup>
    import { FormRules, NSelect } from 'naive-ui';
    import { useUserStore } from '@/store';

    const merchantInfo = computed(() => useUserStore().getMechantInfo) as any;

    interface Props {
        curItemdetail: any;
        gameVenueList: any;
    }
    interface Emits {
        (e: 'update:data', val: any, val2: any): void;
        (e: 'ruleFormRefValidateResult', val: any): void;
    }
    const { t } = useI18n();

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();
    const formRef = ref<any>(null);
    const params = ref({
        activeVenue: {
            activityPlatformId: null, //活动场馆id
            gameVenueName: '', //活动场馆名称
            gameVenueCode: '', //活动场馆code
            categoryId: null, //分类id
            categoryName: '', //分类名称
        },
        rechargeCeil: null, //每日充值上限
        rechargeFloor: null, //每日充值下限
        withdrawMethod: null, //提现方式 1.打码量，2.盈利
        awardMethod: null, //奖励类型 1.现金，2.游戏币
        awardRatio: null, //奖励倍率
        withdrawRatio: null, //提现/打码倍率
    });
    const rules: FormRules = {
        activeVenue: {
            activityPlatformId: [{ required: true, message: t('please_select_activity'), trigger: ['blur', 'input'], type: 'number' }],
        },
        rechargeFloor: {
            type: 'number',
            required: true,
            message: t('The_lower_limit_value_cannot_be_empty'),
            trigger: ['blur', 'input'],
        },
        rechargeCeil: {
            type: 'number',
            required: true,
            message: t('Upper_limit_value_cannot_be_empty'),
            trigger: ['blur', 'input'],
        },
        withdrawMethod: {
            type: 'number',
            required: true,
            message: t('Please_select_the_withdrawal_method'),
            trigger: 'change',
        },
        awardMethod: {
            type: 'number',
            required: true,
            message: t('Please_select_the_reward_type'),
            trigger: 'change',
        },
        awardRatio: {
            type: 'number',
            required: true,
            message: t('Reward_rate cannot be empty'),
            trigger: ['blur', 'input'],
        },
        withdrawRatio: {
            type: 'number',
            required: true,
            message: t('Withdrawal_coding_ratio_cannot_be_empty'),
            trigger: ['blur', 'input'],
        },
    };

    const updateParentData = () => {
        const venue = props.gameVenueList.find(venue => venue.gameVenueId === params.value.activeVenue.activityPlatformId);
        if (venue) {
            params.value.activeVenue.activityPlatformId = venue.gameVenueId;
            params.value.activeVenue.gameVenueName = venue.gameVenueName;
            params.value.activeVenue.gameVenueCode = venue.gameVenueCode;
            params.value.activeVenue.categoryId = venue.gameCategoryId;
            params.value.activeVenue.categoryName = venue.gameCategory;
            const data = {
                specialVenuesRule: params.value,
            };
            emit('update:data', data, 'rule');
            exposeFormRefValidateResult();
        }
    };
    const generateParamsArray = () => {
        if (props) {
            for (const key in params.value) {
                params.value[key] = props.curItemdetail.specialVenuesRule[key];
            }
        }
    };
    generateParamsArray();

    watch(() => params.value, updateParentData, { deep: true });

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
        <n-form ref="formRef" :model="params" :rules="rules">
            <n-grid :cols="3">
                <n-form-item-gi :label="$t('event_venue')" path="activeVenue.activityPlatformId">
                    <n-select
                        v-model:value="params.activeVenue.activityPlatformId"
                        :options="gameVenueList"
                        label-field="gameVenueName"
                        value-field="gameVenueId"
                        class="w-240" />
                </n-form-item-gi>
                <n-form-item-gi :label="$t('Withdrawal_Methods')" path="withdrawMethod">
                    <n-radio-group v-model:value="params.withdrawMethod">
                        <n-space>
                            <n-radio :value="1">{{ $t('Coding_volume') }}</n-radio>
                            <n-radio :value="2">{{ $t('profit') }}</n-radio>
                        </n-space>
                    </n-radio-group>
                </n-form-item-gi>
                <n-form-item-gi :label="$t('Reward_Type')" path="awardMethod">
                    <n-radio-group v-model:value="params.awardMethod">
                        <n-space>
                            <n-radio :value="1">{{ $t('cash') }}</n-radio>
                            <n-radio :value="2">{{ $t('Game_Coins') }}</n-radio>
                        </n-space>
                    </n-radio-group>
                </n-form-item-gi>
                <n-form-item-gi :label="$t('Reward_rate')" path="awardRatio">
                    <n-input-number v-model:value="params.awardRatio" :show-button="false" :min="0" class="w-240" />
                </n-form-item-gi>
                <n-form-item-gi :label="$t('Withdrawal_coding rate')" path="withdrawRatio">
                    <n-input-number v-model:value="params.withdrawRatio" :show-button="false" :min="0" class="w-240" />
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="1">
                <n-form-item-gi :label="$t('Daily_top_up_limit')" :required="true">
                    <n-space items="center">
                        <n-form-item path="rechargeFloor" :show-label="false">
                            <n-input-group>
                                <n-input-number
                                    v-model:value="params.rechargeFloor"
                                    :placeholder="$t('Lower_limit')"
                                    :show-button="false"
                                    :min="0"
                                    :max="params.rechargeCeil"
                                    class="w-240" />
                                <n-input-group-label>{{ merchantInfo.symbol }}</n-input-group-label>
                            </n-input-group>
                        </n-form-item>
                        <n-form-item :show-label="false">
                            <span>-</span>
                        </n-form-item>
                        <n-form-item path="rechargeCeil" :show-label="false">
                            <n-input-group>
                                <n-input-number
                                    v-model:value="params.rechargeCeil"
                                    :placeholder="$t('Upper_limit')"
                                    :show-button="false"
                                    :min="params.rechargeFloor"
                                    class="w-240" />
                                <n-input-group-label>{{ merchantInfo.symbol }}</n-input-group-label>
                            </n-input-group>
                        </n-form-item>
                    </n-space>
                </n-form-item-gi>
            </n-grid>
        </n-form>
    </n-card>
</template>
