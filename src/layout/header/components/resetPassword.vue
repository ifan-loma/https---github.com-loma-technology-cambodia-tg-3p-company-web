<script lang="ts" setup>
    import type { FormItemRule, FormRules } from 'naive-ui';
    import { useCustomModal, useCustomForm, useParams } from '@/hooks';
    import { putchangePassword } from '@/api';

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

    const rules = computed<FormRules>(() => {
        return {
            oldPassword: [
                { required: true, message: t('请输入新密码'), trigger: ['blur', 'input'] },
                {
                    pattern: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{5,15}$/,
                    message: t('旧密码必须包含 5 至 15 个字母和数字的组合'),
                    trigger: 'blur',
                },
            ],
            newPassword: [
                { required: true, message: t('请输入新密码'), trigger: ['blur', 'input'] },
                {
                    pattern: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{5,15}$/,
                    message: t('新密码必须包含5至15位字母和数字的组合'),
                    trigger: 'blur',
                },
                {
                    validator: (rule: FormItemRule, value: string) => value !== params.value.oldPassword,
                    message: t('new password cant be same as old password'),
                    trigger: 'input',
                },
            ],
            confirmPassword: [
                { required: true, message: t('请确认密码'), trigger: ['blur', 'input'] },
                {
                    pattern: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{5,15}$/,
                    message: t('新密码必须包含5至15位字母和数字的组合'),
                    trigger: 'blur',
                },
                { validator: validatePasswordSame, message: t('确认密码必须与新密码保持一致'), trigger: 'input' },
            ],
        };
    });

    const resetPassword = async () => {
        setModalLoading(true);
        try {
            await putchangePassword({ params: params.value });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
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
    <CustomModal class="w-500" v-model:show="showModal" :on-after-leave="close" :title="$t('修改密码')" @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="resetPassword">
            <n-form-item :label="$t('旧密码')" path="oldPassword">
                <CustomInput
                    type="password"
                    show-password-on="click"
                    v-model:value="params.oldPassword"
                    :placeholder="$t('请输入旧密码')"
                    @keydown.enter="submit"
                    :maxlength="15">
                    <template #prefix>
                        <TheIcon icon="ant-design:lock-outlined" :size="18" />
                    </template>
                </CustomInput>
            </n-form-item>
            <n-form-item :label="$t('新密码')" path="newPassword">
                <CustomInput
                    type="password"
                    show-password-on="click"
                    v-model:value="params.newPassword"
                    :placeholder="$t('5-15个字母和数字')"
                    @keydown.enter="submit"
                    :maxlength="15">
                    <template #prefix>
                        <TheIcon icon="ant-design:lock-outlined" :size="18" />
                    </template>
                </CustomInput>
            </n-form-item>
            <n-form-item :label="$t('确认密码')" path="confirmPassword">
                <CustomInput
                    type="password"
                    show-password-on="click"
                    v-model:value="params.confirmPassword"
                    :placeholder="$t('5-15个字母和数字')"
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
                    {{ $t('确定') }}
                </n-button>
                <n-button @click="close" type="warning">
                    <template #icon>
                        <TheIcon icon="ion:ios-close-circle-outline" />
                    </template>
                    {{ $t('重置') }}
                </n-button>
            </n-space>
        </template>
    </CustomModal>
</template>
