<script lang="tsx" setup>
    import { useCustomForm, useParams } from '@/hooks';
    import type { FormRules } from 'naive-ui';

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
        rechargeAmount: null,
        getAwardSingleRechargeAmount: null,
        getAwardDaySumRechargeAmount: null,
        awardProgramme: [],
    };
    const rules: FormRules = {
        getAwardSingleRechargeAmount: [{ required: true, message: t('单笔充值不能为空'), trigger: ['blur', 'input'], type: 'number' }],
        rechargeAmount: [{ required: true, message: t('单笔充值不能为空'), trigger: ['blur', 'input'], type: 'number' }],
    };
    const { formRef, validate } = useCustomForm();
    const { params } = useParams<any>(PARAMS);

    const updateParentData = () => {
        const ruleData = {
            rechargeAndRegisterRule: { ...params.value },
        };
        emit('update:data', ruleData, 'rule');
    };
    const generateParamsArray = () => {
        if (props) {
            for (const key in params.value) {
                params.value[key] = props.curItemdetail.rechargeAndRegisterRule[key] || null;
            }
        }
        for (let i = 0; params.value.awardProgramme.length < 30; i++) {
            params.value.awardProgramme.push({
                day: i + 1,
                amount: null,
            });
        }
    };

    watch(() => params.value, updateParentData, { deep: true });

    defineExpose({
        validate,
    });

    generateParamsArray();
</script>

<template>
    <n-card class="flex-1 p-5 max-w-100% h-100%">
        <CustomForm ref="formRef" :model="params" :rules="rules">
            <n-form-item :label="$t('参与条件')" :required="true" path="rechargeAmount">
                <n-input-group>
                    <n-input-group-label>{{ $t('单笔充值≥') }}</n-input-group-label>
                    <n-input-number v-model:value="params.rechargeAmount" :showButton="false" min="0" />
                    <n-input-group-label>{{ $t('元') }}</n-input-group-label>
                </n-input-group>
            </n-form-item>
            <n-form-item :label="$t('奖金方案')">
                <n-row class="w-1000">
                    <n-col :span="6" v-for="(item, index) in params.awardProgramme" :key="item">
                        <n-form-item
                            :required="true"
                            :path="`awardProgramme[${index}].amount`"
                            :rule="{ required: true, message: `${$t('奖金方案不能为空')}`, trigger: ['input', 'blur'], type: 'number' }">
                            <n-input-group>
                                <n-input-group-label>{{ index + 1 }} {{ '' }}{{ $t('天') }}</n-input-group-label>
                                <n-input-number v-model:value="item.amount" :showButton="false" min="0" />
                            </n-input-group>
                        </n-form-item>
                    </n-col>
                </n-row>
            </n-form-item>
            <n-space>
                <n-form-item :label="$t('领取条件')" :required="true" path="getAwardSingleRechargeAmount">
                    <n-input-group>
                        <n-input-group-label>{{ $t('单笔充值≥') }}</n-input-group-label>
                        <n-input-number v-model:value="params.getAwardSingleRechargeAmount" :showButton="false" min="0" />
                        <n-input-group-label>{{ $t('元') }}</n-input-group-label>
                    </n-input-group>
                </n-form-item>
                <span class="h-34 f-c-c">{{ $t('或') }}</span>
                <n-form-item :required="true" path="getAwardDaySumRechargeAmount">
                    <n-input-group>
                        <n-input-group-label>{{ $t('当日累计有效流水≥') }}</n-input-group-label>
                        <n-input-number
                            v-model:value="params.getAwardDaySumRechargeAmount"
                            :showButton="false"
                            min="0"
                            @change:value="updateParentData" />
                    </n-input-group>
                </n-form-item>
            </n-space>
        </CustomForm>
    </n-card>
</template>

<style lang="scss" scoped></style>
