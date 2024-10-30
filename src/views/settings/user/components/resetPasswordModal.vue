<script lang="ts" setup>
    import { changePasswordByAdmin } from '@/api';
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import type { FormItemRule, FormRules } from 'naive-ui';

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
        title: [t('change_password')],
    });
    const { formRef, submit } = useCustomForm();
    const { params, initParams } = useParams<Request_API.ResetPasswordParams>(PARAMS);

    const rules = computed<FormRules>(() => {
        return {
            newPassword: [
                { required: true, message: t('please_enter_a_new'), trigger: ['blur', 'input'] },
                {
                    pattern: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{5,15}$/,
                    message: t('the_new_password'),
                    trigger: 'blur',
                },
            ],
            confirmPassword: [
                { required: true, message: t('please_confirm'), trigger: ['blur', 'input'] },
                { validator: validatePasswordSame, message: t('the_confirmation'), trigger: 'input' },
            ],
        };
    });

    const validatePasswordSame = (rule: FormItemRule, value: string) => value === params.value.newPassword;

    const _resetPassword = async () => {
        setModalLoading(true);
        try {
            await changePasswordByAdmin({
                params: {
                    id: props.curItemdetail.id,
                    newPassword: params.value.newPassword,
                    confirmPassword: params.value.confirmPassword,
                },
            });
            window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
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
            <n-form-item :label="$t('new_password')" path="newPassword">
                <CustomInput
                    type="password"
                    v-model:value="params.newPassword"
                    :placeholder="$t('5-15_letter')"
                    :maxlength="15"
                    show-password-on="click">
                    <template #prefix>
                        <TheIcon icon="ant-design:lock-outlined" :size="18" />
                    </template>
                </CustomInput>
            </n-form-item>
            <n-form-item :label="$t('confirmation_password')" path="confirmPassword">
                <CustomInput
                    type="password"
                    v-model:value="params.confirmPassword"
                    :placeholder="$t('5-15_letter')"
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
