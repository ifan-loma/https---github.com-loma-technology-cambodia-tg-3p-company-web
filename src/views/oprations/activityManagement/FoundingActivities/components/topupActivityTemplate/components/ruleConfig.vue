<script lang="tsx" setup>
    import type { FormRules } from 'naive-ui';
    import { useCustomForm, useParams } from '@/hooks';

    interface Props {
        curItemdetail: any;
        gameVenueList: any;
    }
    interface Emits {
        (e: 'update:data', val: any, val2: any): void;
    }

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();
    const { t } = useI18n();

    const PARAMS = {
        rechargeAmount: '',
        getAwardSingleRechargeAmount: '',
        getAwardDaySumRechargeAmount: '',
        awardProgramme: [],
    };
    const rules: FormRules = {
        getAwardSingleRechargeAmount: [{ required: true, message: t('请输入'), trigger: ['blur', 'input'], type: 'number' }],
        rechargeAmount: [{ required: true, message: t('请输入'), trigger: ['blur', 'input'], type: 'number' }],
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
                params.value[key] = props.curItemdetail.rechargeAndRegisterRule[key];
            }
        }
        for (let i = 0; params.value.awardProgramme.length < 30; i++) {
            params.value.awardProgramme.push({
                day: i + 1,
                amount: '',
            });
        }
    };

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
                    <n-input-number v-model:value="params.rechargeAmount" @change="updateParentData" :showButton="false" />
                    <n-input-group-label>{{ $t('元') }}</n-input-group-label>
                </n-input-group>
            </n-form-item>
            <n-row>
                <n-col :span="2">
                    <n-form-item :label="$t('奖金方案')" />
                </n-col>
                <n-col :span="22">
                    <n-row>
                        <n-col :span="6" v-for="(item, index) in params.awardProgramme" :key="item">
                            <n-form-item
                                :required="true"
                                :path="`awardProgramme[${index}].amount`"
                                :rule="{ required: true, message: `${$t('请输入')}`, trigger: ['input', 'blur'], type: 'number' }">
                                <n-input-group>
                                    <n-input-group-label>{{ index + 1 }} {{ '' }}{{ $t('天') }}</n-input-group-label>
                                    <n-input-number v-model:value="item.amount" :showButton="false" />
                                </n-input-group>
                            </n-form-item>
                        </n-col>
                    </n-row>
                </n-col>
            </n-row>

            <div class="flex">
                <n-form-item :label="$t('领取条件')" :required="true" path="getAwardSingleRechargeAmount" @change="updateParentData">
                    <n-input-group>
                        <n-input-group-label>{{ $t('单笔充值≥') }}</n-input-group-label>
                        <n-input-number v-model:value="params.getAwardSingleRechargeAmount" :showButton="false" :style="{ width: '33%' }" />
                        <n-input-group-label>{{ $t('元') }}</n-input-group-label>
                    </n-input-group>
                </n-form-item>
                <span class="w-50 mt-5 ml--20">{{ $t('或') }}</span>
                <n-form-item :required="true" path="getAwardDaySumRechargeAmount" @change="updateParentData">
                    <n-input-group>
                        <n-input-group-label>{{ $t('当日累计有效流水≥') }}</n-input-group-label>
                        <n-input-number v-model:value="params.getAwardDaySumRechargeAmount" :showButton="false" :style="{ width: '33%' }" />
                    </n-input-group>
                </n-form-item>
            </div>
        </CustomForm>
    </n-card>
</template>

<style lang="scss" scoped></style>
