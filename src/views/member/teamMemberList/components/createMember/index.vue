<script setup lang="tsx">
    import { addOrEditMember, isCheckMemberName, queryMerchantAgentList } from '@/api';
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import { debounce } from '@pureadmin/utils';
    import type { FormItemRule, FormRules, SelectRenderLabel } from 'naive-ui';
    import { getLocal } from '~/src/utils';
    import memberInfo from './memberInfo/index.vue';

    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }
    const props = defineProps<{
        show: boolean;
        countryList: any;
        curItemdetail: any;
    }>();

    const emit = defineEmits<Emits>();

    const { t } = useI18n();

    const { showModal, modalLoading, setModalLoading } = useCustomModal(props, emit);

    const PARAMS = {
        id: undefined,
        agentId: null,
        memberAccount: '',
        phoneCode: null, //手机区号 (Phone Area Code)
        phoneNumber: null, //手机号 (Phone Number)
        userRebateRate: null,
        recommender: '', //推荐人账号 (Renren proxy account (superior member account))
    };

    const { formRef, submit } = useCustomForm();
    const { params, initParams } = useParams(PARAMS);

    const rules: FormRules = {
        memberAccount: [
            {
                required: false,
                trigger: ['blur', 'input'],
                validator: async (rule: FormItemRule, value: string) => {
                    if (!value) return;
                    var regex = /^(?![0-9]+$)(?![a-zA-Z]+$)[0-9A-Za-z]{6,20}$/;
                    return new Promise<void>((resolve, reject) => {
                        console.log(regex.test(value));
                        if (!regex.test(value)) {
                            reject(new Error(t('Member_account_must_be_a_6-15-bit_letter_and_digital_combination')));
                        } else {
                            resolve();
                        }
                    });
                },
            },
        ],
    };

    const close = () => initParams();

    const memberInfoShow = ref(false);
    const infoRes = ref({});
    const createAgent = async () => {
        setModalLoading(true);
        try {
            const { datas } = await addOrEditMember({
                params: params.value,
            });
            if (!props.curItemdetail.memberId) {
                infoRes.value = {
                    memberAccount: datas.memberAccount,
                    merchantCode: datas.merchantCode,
                    password: datas.password,
                };
                memberInfoShow.value = true;
            }
            window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
            emit('getData');
            showModal.value = false;
        } finally {
            setModalLoading(false);
        }
    };

    const newAgentOptions = ref<any[]>([]);
    const getAgentList = async () => {
        newAgentOptions.value = [];
        try {
            const { datas } = await queryMerchantAgentList();
            datas &&
                datas.forEach((item: any) => {
                    newAgentOptions.value.push({
                        label: item.agentAccName,
                        value: item.id,
                    });
                });
        } catch (err) {
            console.error(err);
        }
    };

    const init = () => {
        getAgentList();
        if (props.curItemdetail.memberId) {
            params.value = {
                id: props.curItemdetail.memberId,
                memberAccount: props.curItemdetail.memberAccount,
                agentId: props.curItemdetail.agentId ? props.curItemdetail.agentId : null,
                phoneCode: props.curItemdetail.phoneCode, //手机区号 (Phone Area Code)
                phoneNumber: props.curItemdetail.phoneNumber, //手机号 (Phone Number)
                userRebateRate: props.curItemdetail.userRebateRate ? props.curItemdetail.userRebateRate : null,
                recommender: props.curItemdetail.recommender, //推荐人账号 (Renren proxy account (superior member account))
            };
        } else {
            params.value = {
                id: undefined,
                agentId: null,
                memberAccount: '',
                phoneCode: null, //手机区号 (Phone Area Code)
                phoneNumber: null, //手机号 (Phone Number)
                userRebateRate: null,
                recommender: '', //推荐人账号 (Renren proxy account (superior member account))
            };
        }
    };

    //自定义区号标签
    const renderLabel: SelectRenderLabel = (option: any) => {
        return (
            <div class="flex items-center">
                <div class="mr-4">{{ default: () => '(+' + option.phoneCode + ')' }}</div>
                <div class="w-100 truncate">
                    {{ default: () => (getLocal('language') === 'zh-CN' ? option.countryCnName : option.countryEnName) }}
                </div>
            </div>
        );
    };

    const debouncedHandleInput = debounce(async () => {
        try {
            const { datas } = await isCheckMemberName({
                params: {
                    memberAccountNumber: params.value.recommender,
                },
            });
            if (!datas) {
                window.$message?.error(t('account_not_exist'));
            } else {
                if (props.curItemdetail.memberAccount && props.curItemdetail.memberAccount === params.value.recommender) {
                    window.$message?.error(t('account_own_account'));
                }
            }
        } catch (err) {
            console.log(err);
        }
    }, 1000);

    const inputHandle = () => {
        debouncedHandleInput();
    };

    //会员账号校验是否存在
    const memberAccountHandle = () => {
        debouncedMemberAccount();
    };

    const debouncedMemberAccount = debounce(async () => {
        try {
            const { datas } = await isCheckMemberName({
                params: {
                    memberAccountNumber: params.value.memberAccount,
                },
            });
            if (datas) {
                window.$message?.error(t('Member_account_already_exists_please_re_enter'), { duration: 3000 });
            }
        } catch (err) {
            console.log(err);
        }
    }, 1000);
</script>

<template>
    <div>
        <CustomModal
            v-model:show="showModal"
            :loading="modalLoading"
            :title="curItemdetail.memberId ? $t('edit_member') : $t('new_members')"
            :on-after-leave="close"
            @submit="submit"
            class="w-450"
            :handle-init="init">
            <CustomForm ref="formRef" :model="params" :rules="rules" @handle="createAgent">
                <n-form-item :label="$t('member_account')" path="memberAccount">
                    <CustomInput
                        v-model:value="params.memberAccount"
                        :disabled="curItemdetail.memberId ? true : false"
                        :placeholder="$t('member_account')"
                        maxlength="15"
                        @input="memberAccountHandle" />
                </n-form-item>
                <n-form-item :label="$t('Agent')" path="agentId">
                    <n-select v-model:value="params.agentId" filterable :options="newAgentOptions" clearable :placeholder="$t('Agent')" />
                </n-form-item>
                <n-form-item :label="$t('phone_number_')" :show-feedback="false">
                    <n-input-group>
                        <n-form-item path="phoneCode" class="!w-280">
                            <n-select
                                v-model:value="params.phoneCode"
                                :options="countryList"
                                filterable
                                :consistent-menu-width="false"
                                :render-label="renderLabel"
                                value-field="phoneCode"
                                :placeholder="$t('phone_area')"></n-select>
                        </n-form-item>
                        <n-form-item path="phoneNumber" class="w-100%">
                            <n-input-number v-model:value="params.phoneNumber" :show-button="false" :placeholder="$t('phone_number')" :min="0" />
                        </n-form-item>
                    </n-input-group>
                </n-form-item>
                <n-form-item :label="$t('wash_code')">
                    <n-input-number
                        v-model:value="params.userRebateRate"
                        :min="0"
                        :max="100"
                        :placeholder="$t('wash_code')"
                        :show-button="false"
                        class="w-100%">
                        <template #suffix>%</template>
                    </n-input-number>
                </n-form-item>
                <n-form-item :label="$t('referrer_account')" path="recommender">
                    <CustomInput
                        v-model:value="params.recommender"
                        :disabled="params.id ? true : false"
                        :placeholder="$t('referrer_account')"
                        @input="inputHandle" />
                </n-form-item>
            </CustomForm>
        </CustomModal>
        <memberInfo v-model:show="memberInfoShow" :infoRes="infoRes" />
    </div>
</template>
