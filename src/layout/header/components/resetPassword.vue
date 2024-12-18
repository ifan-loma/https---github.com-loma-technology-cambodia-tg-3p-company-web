<script lang="ts" setup>
    import { putchangePassword } from '@/api';
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import type { FormItemRule } from 'naive-ui';

    interface Props {
        show: boolean;
    }

    interface Emits {
        (e: 'update:show', val: boolean): void;
    }

    const props = defineProps<Props>();

    const emit = defineEmits<Emits>();

    const PARMAS = {
        oldPassword: '',
        newPassword: '',
        confirmPassword: '',
    };

    const { t } = useI18n();
    const { modalLoading, showModal, setModalLoading } = useCustomModal(props, emit);
    const { formRef, submit, restoreValidation } = useCustomForm();
    const { params, initParams } = useParams<Request_API.changePasswordParams>(PARMAS);

    const validatePasswordSame = (rule: FormItemRule, value: string) => value === params.value.newPassword;

    const rules = computed<any>(() => {
        return {
            oldPassword: [
                { required: true, message: t('please_enter_the_old'), trigger: ['blur', 'input'] },
                {
                    pattern: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{5,15}$/,
                    message: t('the_old'),
                    trigger: 'blur',
                },
            ],
            newPassword: [
                { required: true, message: t('please_enter_a_new_password'), trigger: ['blur', 'input'] },
                {
                    pattern: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{5,15}$/,
                    message: t('the_new_password'),
                    trigger: 'blur',
                },
                {
                    validator: (rule: FormItemRule, value: string) => value && value !== params.value.oldPassword,
                    message: t('the_new'),
                    trigger: 'input',
                },
            ],
            confirmPassword: [
                { required: true, message: t('please_confirm'), trigger: ['blur', 'input'] },
                {
                    pattern: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{5,15}$/,
                    message: t('the_new_password'),
                    trigger: 'blur',
                },
                { validator: validatePasswordSame, message: t('the_confirmation'), trigger: 'input' },
            ],
        };
    });

    const resetPassword = async () => {
        setModalLoading(true);
        try {
            await putchangePassword({ params: params.value });
            window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
            showModal.value = false;
        } finally {
            setModalLoading(false);
        }
    };

    const close = () => {
        initParams();
        restoreValidation();
    };
</script>

<template>
    <CustomModal class="w-500" v-model:show="showModal" :on-after-leave="close" :title="$t('change_password')" @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="resetPassword">
            <n-form-item :label="$t('old_password')" path="oldPassword">
                <CustomInput
                    type="password"
                    show-password-on="click"
                    v-model:value="params.oldPassword"
                    :placeholder="$t('please_enter_the_old')"
                    @keydown.enter="submit"
                    :maxlength="15">
                    <template #prefix>
                        <TheIcon icon="ant-design:lock-outlined" :size="18" />
                    </template>
                </CustomInput>
            </n-form-item>
            <n-form-item :label="$t('new_password')" path="newPassword">
                <CustomInput
                    type="password"
                    show-password-on="click"
                    v-model:value="params.newPassword"
                    :placeholder="$t('5-15_letters')"
                    @keydown.enter="submit"
                    :maxlength="15">
                    <template #prefix>
                        <TheIcon icon="ant-design:lock-outlined" :size="18" />
                    </template>
                </CustomInput>
            </n-form-item>
            <n-form-item :label="$t('confirmation_password')" path="confirmPassword">
                <CustomInput
                    type="password"
                    show-password-on="click"
                    v-model:value="params.confirmPassword"
                    :placeholder="$t('5-15_letters')"
                    @keydown.enter="submit"
                    :maxlength="15">
                    <template #prefix>
                        <TheIcon icon="ant-design:lock-outlined" :size="18" />
                    </template>
                </CustomInput>
            </n-form-item>
        </CustomForm>
        <template #footer>
            <n-space justify="center">
                <n-button type="success" @click="submit" :loading="modalLoading">
                    <template #icon>
                        <TheIcon icon="ant-design:check-circle-outlined" />
                    </template>
                    {{ $t('confirm_') }}
                </n-button>
                <n-button @click="close" type="warning">
                    <template #icon>
                        <TheIcon icon="ion:ios-close-circle-outline" />
                    </template>
                    {{ $t('reset') }}
                </n-button>
            </n-space>
        </template>
    </CustomModal>
</template>
