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

    const PARAMS = {
        rechargeAmount: 0,
        getAwardSingleRechargeAmount: 0,
        getAwardDaySumRechargeAmount: 0,
        awardProgramme: [],
    };

    const { formRef, validate } = useCustomForm();
    const { params } = useParams<any>(PARAMS);

    // const updateawardProgramme = (childData: any) => {
    //     if (index.value !== null) {
    //         awardData.value[index] = childData;
    //     } else {
    //         awardData.value.push(childData);
    //     }
    //     updateParentData();
    // };
    const updateParentData = () => {
        console.log('params', params.value);
        const ruleData = {
            rechargeAndRegisterRule: { ...params.value },
        };
        emit('update:data', ruleData, 'rule');
    };
    const generateParamsArray = () => {
        console.log('props', props);
        if (props) {
            for (const key in params.value) {
                params.value[key] = props.curItemdetail.rechargeAndRegisterRule[key];
            }
        }
        for (let i = 0; params.value.awardProgramme.length < 30; i++) {
            params.value.awardProgramme.push({
                day: i + 1,
                amount: 0,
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
        <CustomForm ref="formRef" :model="params">
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="10" :label="$t('免费转')" :required="true" path="rechargeAmount">
                    <CustomInput v-model:value="params.rechargeAmount" :placeholder="$t(' 站点名称')" @change="updateParentData">
                        <template #prefix>
                            {{ $t('登陆送') }}
                        </template>
                        <template #suffix>{{ $t('次抽奖') }}</template>
                    </CustomInput>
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
                    <n-input-number v-model:value="item.amount" :placeholder="$t('站点名称')" :showButton="false" @change="updateParentData">
                        <template #prefix>{{ index + 1 }} {{ '' }}{{ $t('级') }}</template>
                    </n-input-number>
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12" class="mt-20">
                <n-form-item-gi :span="12" :label="$t('领取条件')" :required="true" path="getAwardSingleRechargeAmount">
                    <n-input v-model:value="params.getAwardSingleRechargeAmount" :placeholder="$t(' 站点名称')" @change="updateParentData">
                        <template #prefix>{{ $t('单笔充值≥') }}</template>
                        <template #suffix>{{ $t('元') }}</template>
                    </n-input>
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('或')" :required="true" path="getAwardDaySumRechargeAmount">
                    <n-input v-model:value="params.getAwardDaySumRechargeAmount" :placeholder="$t(' 站点名称')" @change="updateParentData">
                        <template #prefix>{{ $t('当日累计有效流水≥') }}</template>
                    </n-input>
                </n-form-item-gi>
            </n-grid>
        </CustomForm>
    </n-card>
</template>

<style lang="scss" scoped></style>
