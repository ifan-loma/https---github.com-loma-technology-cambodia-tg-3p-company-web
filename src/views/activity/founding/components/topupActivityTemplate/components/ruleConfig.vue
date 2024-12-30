<script lang="tsx" setup>
    import { useParams } from '@/hooks';
    import { useUserStore } from '@/store';
    import type { FormRules } from 'naive-ui';

    const merchantInfo = computed(() => useUserStore().getMechantInfo) as any;
    interface Props {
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
        rechargeAmount: null,
        getAwardSingleRechargeAmount: null,
        getAwardDaySumRechargeAmount: null,
        awardProgramme: [
            {
                day: 1,
                amount: null,
            },
        ],
    };
    const rules: FormRules = {
        getAwardSingleRechargeAmount: [{ required: true, message: t('please_enter'), trigger: ['blur', 'input'], type: 'number' }],
        getAwardDaySumRechargeAmount: [{ required: true, message: t('please_enter'), trigger: ['blur', 'input'], type: 'number' }],
        rechargeAmount: [{ required: true, message: t('please_enter'), trigger: ['blur', 'input'], type: 'number' }],
    };

    const formRef = ref<any>(null);
    const { params } = useParams<any>(PARAMS);

    const updateParentData = () => {
        const ruleData = {
            rechargeAndRegisterRule: { ...params.value },
        };
        emit('update:data', ruleData, 'rule');
        exposeFormRefValidateResult();
    };
    const generateParamsArray = () => {
        if (props) {
            for (const key in params.value) {
                params.value[key] = props.curItemdetail.rechargeAndRegisterRule[key] || null;
            }
        }
    };

    //新增资金方案
    const addHandle = () => {
        if (params.value.awardProgramme.length < 30) {
            params.value.awardProgramme.push({
                day: params.value.awardProgramme.length + 1,
                amount: null,
            });
        }
    };

    //删除资金方案
    const minusHandle = (index: number) => {
        params.value.awardProgramme.splice(index, 1);
        params.value.awardProgramme.map((item: any, index: number) => {
            item.day = index + 1;
        });
    };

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

    generateParamsArray();
</script>

<template>
    <n-card>
        <n-form ref="formRef" :model="params" :rules="rules">
            <n-form-item :label="$t('participation_conditions')" :required="true" path="rechargeAmount">
                <n-input-group>
                    <n-input-group-label>{{ $t('single_recharge') }}</n-input-group-label>
                    <n-input-number v-model:value="params.rechargeAmount" :showButton="false" min="0" />
                    <n-input-group-label>{{ merchantInfo.symbol }}</n-input-group-label>
                </n-input-group>
            </n-form-item>
            <n-space>
                <n-form-item :label="$t('receiving_conditions')" :required="true" path="getAwardSingleRechargeAmount">
                    <n-input-group>
                        <n-input-group-label>{{ $t('Cumulative_recharge_on_the_day') }} ≥</n-input-group-label>
                        <n-input-number v-model:value="params.getAwardSingleRechargeAmount" :showButton="false" min="0" />
                        <n-input-group-label>{{ merchantInfo.symbol }}</n-input-group-label>
                    </n-input-group>
                </n-form-item>
                <div class="flex h-100% items-center">{{ $t('or') }}</div>
                <n-form-item :required="true" path="getAwardDaySumRechargeAmount">
                    <n-input-group>
                        <n-input-group-label>{{ $t('daily_cumulative') }}</n-input-group-label>
                        <n-input-number
                            v-model:value="params.getAwardDaySumRechargeAmount"
                            :showButton="false"
                            min="0"
                            @change:value="updateParentData" />
                    </n-input-group>
                </n-form-item>
            </n-space>
            <n-card :title="$t('prize_scheme')">
                <n-grid :cols="4">
                    <n-form-item-gi
                        v-for="(item, index) in params.awardProgramme"
                        :key="index"
                        required="true"
                        :path="`awardProgramme[${index}].amount`"
                        :rule="{ required: true, message: `${$t('Cant_be_empty')}`, trigger: ['input', 'blur'], type: 'number' }">
                        <n-input-group class="w-210">
                            <n-input-group-label class="w-60">{{ item.day }}{{ $t('days') }}</n-input-group-label>
                            <n-input-number v-model:value="item.amount" :showButton="false" :min="0" class="w-140" />
                        </n-input-group>
                        <n-button type="error" ghost circle size="small" @click="minusHandle(index)" v-if="params.awardProgramme.length > 1">
                            <template #default>
                                <TheIcon icon="ep:delete"></TheIcon>
                            </template>
                        </n-button>
                    </n-form-item-gi>
                </n-grid>

                <n-button type="primary" circle ghost size="small" @click="addHandle">
                    <template #default>
                        <TheIcon icon="ep:plus"></TheIcon>
                    </template>
                </n-button>
            </n-card>
        </n-form>
    </n-card>
</template>
