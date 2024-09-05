<!--
 * @Author: your name
 * @Date: 2024-08-06 19:46:53
 * @LastEditors: your name
 * @LastEditTime: 2024-08-07 16:56:14
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\activity\founding\components\inviteFriendsTemplate\components\ruleConfig.vue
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
        condition: '', //领奖条件 1-绑定手机号和银行卡 2-无条件 Prize conditions 1-Binding mobile phone number and bank card 2-No condition
        firstDepositAmount: null, //首存金额 Friends First Deposit Amount
        awardRules: [
            {
                invitationCstNum: null, //邀请人数≥ Number of invitations
                invitationAwardAmount: null, //邀请礼金(元) Invitation Gift
                invitedAwardAmount: null, //被邀请人礼金(元) Invitee Gift
                multiple: null, //流水(倍) running water
                cellingReceiveAmount: null, //最高可领取彩金 Maximum jackpot available
            },
        ],
    };
    const { formRef, validate } = useCustomForm();
    const { params } = useParams<any>(PARAMS);

    const conditionOptions = ref([
        {
            label: t('bind_mobile'),
            value: 1,
        },
        {
            label: t('unconditional'),
            value: 2,
        },
    ]);

    const updateParentData = () => {
        const ruleData = {
            invitationRule: { ...params.value },
        };
        emit('update:data', ruleData, 'rule');
    };
    const generateParamsArray = () => {
        if (props) {
            for (const key in params.value) {
                params.value[key] = props.curItemdetail.invitationRule[key] || null;
            }

            params.value.awardRules = props.curItemdetail.invitationRule.awardRules;
        }
    };

    const plusHandle = () => {
        params.value.awardRules.push({
            invitationCstNum: null, //邀请人数≥ Number of invitations
            invitationAwardAmount: null, //邀请礼金(元) Invitation Gift
            invitedAwardAmount: null, //被邀请人礼金(元) Invitee Gift
            multiple: null, //流水(倍) running water
            cellingReceiveAmount: null, //最高可领取彩金 Maximum jackpot available
        });
    };
    const minusHandle = (index: number) => {
        params.value.awardRules.splice(index, 1);
    };

    watch(() => params.value, updateParentData, { deep: true });

    defineExpose({
        validate,
    });

    generateParamsArray();
</script>

<template>
    <n-card class="flex-1 p-5 max-w-100% h-100%">
        <CustomForm ref="formRef" :model="params">
            <n-form-item
                :label="$t('prize_claim')"
                path="condition"
                :rule="{
                    required: true,
                    message: t('please_enter'),
                    trigger: ['blur', 'input'],
                    type: 'number',
                }">
                <n-select v-model:value="params.condition" :options="conditionOptions" class="w-200"></n-select>
            </n-form-item>
            <n-form-item
                :label="$t('first_deposit')"
                :required="true"
                path="firstDepositAmount"
                :rule="{
                    required: true,
                    message: t('please_enter'),
                    trigger: ['blur', 'input'],
                    type: 'number',
                }">
                <n-input-number v-model:value="params.firstDepositAmount" :showButton="false" class="w-200">
                    <template #suffix>
                        {{ $t('yuan') }}
                    </template>
                </n-input-number>
            </n-form-item>
            <n-space v-for="(item, index) in params.awardRules" :key="index">
                <n-form-item
                    label-placement="top"
                    label-align="left"
                    :label="$t('number_of_invitations')"
                    :path="`awardRules[${index}].invitationCstNum`"
                    :rule="{
                        required: true,
                        message: t('please_enter'),
                        trigger: ['blur', 'input'],
                        type: 'number',
                    }">
                    <n-input-number v-model:value="item.invitationCstNum" :showButton="false" class="w-160"></n-input-number>
                </n-form-item>
                <n-form-item
                    label-placement="top"
                    label-align="left"
                    :label="$t('invitation_bonus')"
                    :path="`awardRules[${index}].invitationAwardAmount`"
                    :rule="{
                        required: true,
                        message: t('please_enter'),
                        trigger: ['blur', 'input'],
                        type: 'number',
                    }">
                    <n-input-number v-model:value="item.invitationAwardAmount" :showButton="false" class="w-160" />
                </n-form-item>
                <n-form-item
                    label-placement="top"
                    label-align="left"
                    :label="$t('invited_person')"
                    :path="`awardRules[${index}].invitedAwardAmount`"
                    :rule="{
                        required: true,
                        message: t('please_enter'),
                        trigger: ['blur', 'input'],
                        type: 'number',
                    }">
                    <n-input-number v-model:value="item.invitedAwardAmount" :showButton="false" class="w-160" />
                </n-form-item>

                <n-form-item
                    label-placement="top"
                    label-align="left"
                    :label="$t('wagering_(times)')"
                    :path="`awardRules[${index}].multiple`"
                    :rule="{
                        required: true,
                        message: t('please_enter'),
                        trigger: ['blur', 'input'],
                        type: 'number',
                    }">
                    <n-input-number v-model:value="item.multiple" :showButton="false" class="w-160" />
                </n-form-item>
                <n-form-item
                    label-placement="top"
                    label-align="left"
                    :label="$t('maximum_bonus')"
                    :path="`awardRules[${index}].cellingReceiveAmount`"
                    :rule="{
                        required: true,
                        message: t('please_enter'),
                        trigger: ['blur', 'input'],
                        type: 'number',
                    }">
                    <n-input-number v-model:value="item.cellingReceiveAmount" :showButton="false" class="w-160" />
                    <div class="ml-16">
                        <n-button @click="minusHandle(index)" v-if="params.awardRules.length > 1">
                            <template #icon>
                                <TheIcon icon="ant-design:delete-outlined" class="text-red" />
                            </template>
                        </n-button>
                        <n-button v-if="index === params.awardRules.length - 1" @click="plusHandle">
                            <template #icon>
                                <TheIcon icon="ant-design:plus-outlined" class="text-blue-500" />
                            </template>
                        </n-button>
                    </div>
                </n-form-item>
            </n-space>
        </CustomForm>
    </n-card>
</template>
