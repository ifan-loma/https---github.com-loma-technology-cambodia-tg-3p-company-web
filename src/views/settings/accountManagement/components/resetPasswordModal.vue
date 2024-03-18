<script lang="ts" setup>
    import type { FormItemRule, FormRules } from 'naive-ui';
    import { useCustomModal, useCustomForm, useParams } from '@/hooks';
    import { putresetPassword } from '@/api';

    interface Props {
        show: boolean;
        curItemdetail: Partial<Request_API.UsersListResult>;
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
        oldPassword: '',
        newPassword: '',
        confirmPassword: '',
    };

    const { t } = useI18n();
    const { title, showModal, modalLoading, setModalLoading } = useCustomModal(props, emit, {
        title: [t('修改密码')],
    });
    const { formRef, submit } = useCustomForm();
    const { params, initParams } = useParams<Request_API.ResetPasswordParams>(PARAMS);

    const rules = computed<FormRules>(() => {
        return {
            newPassword: [
                { required: true, message: t('请输入新密码'), trigger: ['blur', 'input'] },
                {
                    pattern: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{5,15}$/,
                    message: t('新密码必须包含5至15位字母和数字的组合'),
                    trigger: 'blur',
                },
            ],
            confirmPassword: [
                { required: true, message: t('请确认密码'), trigger: ['blur', 'input'] },
                { validator: validatePasswordSame, message: t('确认密码必须与新密码保持一致'), trigger: 'input' },
            ],
        };
    });

    const validatePasswordSame = (rule: FormItemRule, value: string) => value === params.value.newPassword;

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

    const close = () => initParams();
</script>

<template>
    <CustomModal v-model:show="showModal" :loading="modalLoading" :on-after-leave="close" class="w-500" :title="title" @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="_resetPassword">
            <n-form-item :label="$t('新密码')" path="newPassword">
                <CustomInput
                    type="password"
                    v-model:value="params.newPassword"
                    :placeholder="$t('5-15个字母和数字组合')"
                    :maxlength="15"
                    show-password-on="click">
                    <template #prefix>
                        <TheIcon icon="ant-design:lock-outlined" :size="18" />
                    </template>
                </CustomInput>
            </n-form-item>
            <n-form-item :label="$t('确认密码')" path="confirmPassword">
                <CustomInput
                    type="password"
                    v-model:value="params.confirmPassword"
                    :placeholder="$t('5-15个字母和数字组合')"
                    :maxlength="15"
                    show-password-on="click">
                    <template #prefix>
                        <TheIcon icon="ant-design:lock-outlined" :size="18" />
                    </template>
                </CustomInput>
            </n-form-item>
        </CustomForm>
    </CustomModal>
</template>
