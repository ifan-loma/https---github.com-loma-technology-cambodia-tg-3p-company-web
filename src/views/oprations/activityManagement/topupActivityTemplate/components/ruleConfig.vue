<script lang="tsx" setup>
    import { useLangStore } from '@/store';
    import { useCustomForm, useParams, useLoading } from '@/hooks';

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
        getAwardDaySumRechargeAmount: [{ required: true, message: t('请输入'), trigger: ['blur', 'input'], type: 'number' }],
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
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="10" :label="$t('免费转')" :required="true" path="rechargeAmount">
                    <n-input-group>
                        <n-input-group-label>{{ $t('登陆送') }}</n-input-group-label>
                        <n-input-number
                            v-model:value="params.rechargeAmount"
                            :placeholder="$t(' 站点名称')"
                            @change="updateParentData"
                            :showButton="false" />
                        <n-input-group-label>{{ $t('次抽奖') }}</n-input-group-label>
                    </n-input-group>
                </n-form-item-gi>
            </n-grid>

            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi
                    v-for="(item, index) in params.awardProgramme"
                    :key="item"
                    :span="6"
                    :required="true"
                    :path="`awardProgramme[${index}].amount`"
                    :rule="{
                        required: true,
                        message: `${$t('请输入')}`,
                        trigger: ['input', 'blur'],
                        type: 'number',
                    }">
                    <n-input-group>
                        <n-input-group-label>{{ index + 1 }} {{ '' }}{{ $t('级') }}</n-input-group-label>
                        <n-input-number v-model:value="item.amount" :placeholder="$t('站点名称')" :showButton="false" />
                    </n-input-group>
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12" class="mt-20">
                <n-form-item-gi :span="12" :label="$t('领取条件')" :required="true" path="getAwardSingleRechargeAmount" @change="updateParentData">
                    <n-input-group>
                        <n-input-group-label>{{ $t('单笔充值≥') }}</n-input-group-label>
                        <n-input-number
                            v-model:value="params.getAwardSingleRechargeAmount"
                            :placeholder="$t(' 站点名称')"
                            :showButton="false"
                            :style="{ width: '33%' }" />
                        <n-input-group-label>{{ $t('元') }}</n-input-group-label>
                    </n-input-group>
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('或')" :required="true" path="getAwardDaySumRechargeAmount" @change="updateParentData">
                    <n-input-group>
                        <n-input-group-label>{{ $t('当日累计有效流水≥') }}</n-input-group-label>
                        <n-input-number
                            v-model:value="params.getAwardDaySumRechargeAmount"
                            :placeholder="$t(' 站点名称')"
                            :showButton="false"
                            :style="{ width: '33%' }" />
                    </n-input-group>
                </n-form-item-gi>
            </n-grid>
        </CustomForm>
    </n-card>
</template>

<style lang="scss" scoped></style>
