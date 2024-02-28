<script lang="ts" setup>
    import type { FormRules } from 'naive-ui';
    import { useCustomModal, useCustomForm, useParams, useClipboard } from '@/hooks';
    import { putresetPassword } from '@/api';

    interface Props {
        show: boolean;
        curItemdetail: any;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
    }

    const props = withDefaults(defineProps<Props>(), {
        curItemdetail: () => ({}),
        show: false,
    });
    const emit = defineEmits<Emits>();

    const PARAMS = {
        password: '',
    };

    const { t } = useI18n();
    const { copy } = useClipboard();
    const { title, showModal, modalLoading, setModalLoading } = useCustomModal(props, emit, {
        title: [t('提示')],
    });
    const { formRef, submit } = useCustomForm();
    const { params, initParams } = useParams<any>(PARAMS);
    const rules = computed<FormRules>(() => {
        return {
            password: [
                { required: true, message: t('请输入新密码'), trigger: ['blur', 'input'] },
                {
                    pattern: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,15}$/,
                    message: t('新密码必须包含5至15位字母和数字的组合'),
                    trigger: 'blur',
                },
            ],
        };
    });

    const _resetPassword = async () => {
        setModalLoading(true);
        try {
            await putresetPassword({
                params: {
                    id: props.curItemdetail.id,
                    newPassword: params.value.newPassword,
                    confirmPassword: params.value.confirmPassword,
                },
            });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            showModal.value = false;
        } finally {
            setModalLoading(false);
        }
    };
    function generatePassword() {
        const length = Math.floor(Math.random() * 10) + 6;
        const charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        let password = '';
        for (let i = 0; i < length; i++) {
            const randomIndex = Math.floor(Math.random() * charset.length);
            password += charset[randomIndex];
        }
        return password;
    }

    const close = () => initParams();
    const handleInit = () => {
        initParams();
        params.value.password = generatePassword();
    };
</script>

<template>
    <CustomModal
        v-model:show="showModal"
        :loading="modalLoading"
        :on-after-leave="close"
        class="w-500"
        :title="title"
        @submit="submit"
        :handleInit="handleInit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="_resetPassword">
            <n-row>
                <n-col :span="18">
                    <n-form-item :label="$t('新密码')" path="password">
                        <n-input v-model:value="params.password" :placeholder="$t('6-15个字母和数字组合')" :maxlength="15" :disabled="true">
                            <template #prefix>
                                <TheIcon icon="ant-design:lock-outlined" :size="18" />
                            </template>
                        </n-input>
                    </n-form-item>
                </n-col>
                <n-col :span="4" class="ml-8">
                    <n-button type="info" @click="copy(params.password)">
                        {{ $t('复制') }}
                        <template #icon>
                            <TheIcon icon="ant-design:copy-outlined" :size="18" />
                        </template>
                    </n-button>
                </n-col>
            </n-row>
        </CustomForm>
    </CustomModal>
</template>
