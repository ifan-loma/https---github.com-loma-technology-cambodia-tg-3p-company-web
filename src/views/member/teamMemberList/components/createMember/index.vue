<script setup lang="tsx">
    import { addOrEditMember, isCheckMemberName } from '@/api';
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import type { FormItemRule, FormRules, SelectRenderLabel } from 'naive-ui';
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
        phoneCode: null, //手机区号 (Phone Area Code)
        phoneNumber: '', //手机号 (Phone Number)
        recommender: '', //推荐人账号 (Renren proxy account (superior member account))
    };

    const { formRef, submit } = useCustomForm();
    const { params, initParams } = useParams(PARAMS);

    const rules: FormRules = {
        phoneCode: [{ required: true, message: t('请选择手机区号'), trigger: ['change'] }],
        phoneNumber: [{ required: true, message: t('请输入手机号'), trigger: ['blur', 'input'] }],
        recommender: [
            {
                required: false,
                trigger: ['blur', 'input'],
                validator: async (rule: FormItemRule, value: string) => {
                    if (!value) return;
                    try {
                        const { datas } = await isCheckMemberName({
                            params: {
                                memberAccountNumber: value,
                            },
                        });
                        return new Promise<void>((resolve, reject) => {
                            if (!datas) {
                                reject(new Error('推荐人账号不存在'));
                            } else {
                                if (props.curItemdetail.memberAccount && props.curItemdetail.memberAccount === value) {
                                    reject(new Error('推荐人账号不能为自己的账号'));
                                } else {
                                    resolve();
                                }
                            }
                        });
                    } catch (err) {
                        console.log(err);
                    }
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
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            emit('getData');
            showModal.value = false;
        } finally {
            setModalLoading(false);
        }
    };

    const init = () => {
        if (props.curItemdetail.memberId) {
            params.value = {
                id: props.curItemdetail.memberId,
                phoneCode: props.curItemdetail.phoneCode, //手机区号 (Phone Area Code)
                phoneNumber: props.curItemdetail.phoneNumber, //手机号 (Phone Number)
                recommender: props.curItemdetail.recommender, //推荐人账号 (Renren proxy account (superior member account))
            };
        } else {
            params.value = {
                id: undefined,
                phoneCode: null, //手机区号 (Phone Area Code)
                phoneNumber: '', //手机号 (Phone Number)
                recommender: '', //推荐人账号 (Renren proxy account (superior member account))
            };
        }
    };

    //自定义区号标签
    const renderLabel: SelectRenderLabel = (option: any) => {
        return (
            <div class="flex items-center">
                <div class="mr-4">{{ default: () => '(+' + option.phoneCode + ')' }}</div>
                <div class="w-100 truncate">{{ default: () => option.countryCnName }}</div>
            </div>
        );
    };
</script>

<template>
    <div>
        <CustomModal
            v-model:show="showModal"
            :loading="modalLoading"
            :title="curItemdetail.memberId ? $t('编辑会员') : $t('新增会员')"
            :on-after-leave="close"
            @submit="submit"
            class="w-450"
            :handle-init="init">
            <CustomForm ref="formRef" :model="params" :rules="rules" @handle="createAgent">
                <n-form-item v-if="curItemdetail.memberId" :label="$t('会员账号')" path="recommender">
                    <n-input v-bind="props" v-model:value="props.curItemdetail.memberAccount" readonly></n-input>
                </n-form-item>
                <n-form-item :label="$t('手机号码')" :show-feedback="false" required>
                    <n-input-group>
                        <n-form-item path="phoneCode" class="!w-280">
                            <n-select
                                v-model:value="params.phoneCode"
                                :options="countryList"
                                filterable
                                :consistent-menu-width="false"
                                :render-label="renderLabel"
                                value-field="phoneCode"
                                :placeholder="$t('手机区号')"></n-select>
                        </n-form-item>
                        <n-form-item path="phoneNumber" class="w-100%">
                            <CustomInput v-model:value="params.phoneNumber" :placeholder="$t('手机号')" />
                        </n-form-item>
                    </n-input-group>
                </n-form-item>
                <n-form-item :label="$t('推荐人账号')" path="recommender">
                    <CustomInput v-model:value="params.recommender" :placeholder="$t('推荐人账号')" />
                </n-form-item>
            </CustomForm>
        </CustomModal>
        <memberInfo v-model:show="memberInfoShow" :infoRes="infoRes" />
    </div>
</template>
