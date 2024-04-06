<script setup lang="ts">
    import type { FormItemRule, FormRules } from 'naive-ui';
    import { addMember, queryMerchantAgentList } from '@/api';
    import { useCustomForm, useCustomModal, useParams, useLoading } from '@/hooks';

    interface Props {
        show: boolean;
        phoneList: any[];
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }
    const props = withDefaults(defineProps<Props>(), {
        show: false,
        phoneList: [] as any,
    });

    const emit = defineEmits<Emits>();

    const { t } = useI18n();

    const { title, showModal, modalLoading, setModalLoading } = useCustomModal(props, emit, {
        title: [t('创建会员')],
    });

    const PARAMS = {
        memberAccount: '', //会员账号
        password: '', //密码
        phoneCode: '86', //手机区号
        phoneNumber: '', //手机号
        basicAgentId: null, //基层代理
    };

    const { formRef, submit } = useCustomForm();
    const { params, initParams } = useParams(PARAMS);
    const { loading, setLoading } = useLoading();

    const memberAccountValidate = (rule: FormItemRule, val: string) => {
        if (!val) {
            return new Error('请输入会员账号');
        } else if (!/^[a-zA-Z0-9]{5,15}$/.test(val)) {
            return new Error('必须为6-15位字母+数字');
        }
        return true;
    };

    const passwordValidate = (rule: FormItemRule, val: string) => {
        if (!val) {
            return new Error(t('请输入密码'));
        } else if (!/^[a-zA-Z0-9]{5,15}$/.test(val)) {
            return new Error('必须为6-15位字母+数字');
        }
        return true;
    };
    const rules = computed<FormRules>(() => {
        return {
            memberAccount: [
                {
                    required: true,
                    validator: memberAccountValidate,
                    trigger: ['input', 'blur'],
                },
            ],
            password: [{ required: true, validator: passwordValidate, trigger: ['blur', 'input'] }],
            phoneCode: [{ required: true, message: t('请选择手机区号'), trigger: ['change'] }],
            phoneNumber: [{ required: true, message: t('请输入手机号'), trigger: ['blur', 'input'] }],
            basicAgentId: [{ required: true, type: 'number', message: t('请选择基层代理'), trigger: ['change', 'blur'] }],
        };
    });

    //获取手机区号
    const phoneCodeList = computed(() => {
        return props.phoneList.map((item: any) => {
            return {
                label: `${item.country}（+${item.code}）`,
                value: item.code,
            };
        });
    });

    const close = () => initParams();

    const createAgent = async () => {
        setModalLoading(true);
        try {
            await addMember({
                params: params.value,
            });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            emit('getData');
            showModal.value = false;
        } finally {
            setModalLoading(false);
        }
    };

    const basicAgentList = ref([]);

    const getBasicAgent = async () => {
        setLoading(true);
        try {
            const { datas } = await queryMerchantAgentList({
                params: {
                    type: 2,
                },
            });
            basicAgentList.value = datas;
        } finally {
            setLoading(false);
        }
    };

    const handleInit = () => {
        getBasicAgent();
    };
</script>

<template>
    <CustomModal
        v-model:show="showModal"
        :loading="modalLoading"
        :title="title"
        :on-after-leave="close"
        @submit="submit"
        :handleInit="handleInit"
        class="w-500">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="createAgent">
            <n-form-item :label="$t('会员账号')" path="memberAccount">
                <CustomInput v-model:value="params.memberAccount" :placeholder="$t('请输入会员账号')" />
            </n-form-item>
            <n-form-item :label="$t('密码')" path="password">
                <CustomInput v-model:value="params.password" :placeholder="$t('请输入密码')" type="password" show-password-on="click" />
            </n-form-item>
            <n-form-item :label="$t('手机号码')" path="phoneNumber">
                <n-input-group>
                    <n-select class="w-300" v-model:value="params.phoneCode" :options="phoneCodeList" />
                    <CustomInput v-model:value="params.phoneNumber" :placeholder="$t('请输入手机号码')" />
                </n-input-group>
            </n-form-item>
            <n-form-item :label="$t('基层代理')" path="basicAgentId">
                <n-select
                    :loading="loading"
                    v-model:value="params.basicAgentId"
                    :options="basicAgentList"
                    label-field="agentName"
                    value-field="agentId" />
            </n-form-item>
        </CustomForm>
    </CustomModal>
</template>
