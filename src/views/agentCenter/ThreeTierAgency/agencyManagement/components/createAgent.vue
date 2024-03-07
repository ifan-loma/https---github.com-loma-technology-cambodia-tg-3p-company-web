<script setup lang="ts">
    import type { FormRules } from 'naive-ui';
    import { useCustomModal, useCustomForm, useParams } from '@/hooks';
    interface Props {
        show: boolean;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
    }
    const props = withDefaults(defineProps<Props>(), {
        show: false,
    });

    const emit = defineEmits<Emits>();

    const { t } = useI18n();

    const { title, showModal, modalLoading, setModalLoading } = useCustomModal(props, emit, {
        title: [t('创建代理')],
    });

    const PARAMS = {
        level: null,
        account: '',
        password: '',
    };

    const { formRef, submit } = useCustomForm();
    const { params, initParams } = useParams<Request_API.ResetPasswordParams>(PARAMS);

    const rules = computed<FormRules>(() => {
        return {
            level: [{ required: true, message: t('请选择代理级别'), trigger: ['change'] }],
            account: [{ required: true, message: t('请输入代理账号'), trigger: ['blur', 'input'] }],
            password: [{ required: true, message: t('请输入密码'), trigger: ['blur', 'input'] }],
        };
    });

    const close = () => initParams();

    const createAgent = async () => {
        setModalLoading(true);
        try {
            // await putresetPassword({
            //     params: {
            //         id: props.curItemdetail.id,
            //         newPassword: params.value.newPassword,
            //         confirmPassword: params.value.confirmPassword,
            //     },
            // });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            showModal.value = false;
        } finally {
            setModalLoading(false);
        }
    };
</script>

<template>
    <CustomModal v-model:show="showModal" :loading="modalLoading" :title="title" :on-after-leave="close" @submit="submit" class="w-500">
        <CustomForm ref="formRef" :model="params" :rules="rules" require-mark-placement="left" @handle="createAgent">
            <n-form-item :label="$t('代理级别')" path="level">
                <n-radio-group v-model:value="params.level" name="radiogroup1">
                    <n-space>
                        <n-radio value="1">总代</n-radio>
                        <n-radio value="2">区域代理</n-radio>
                        <n-radio value="3">基础代理</n-radio>
                    </n-space>
                </n-radio-group>
            </n-form-item>
            <n-form-item :label="$t('代理账号')" path="account">
                <n-input v-model:value="params.account" :placeholder="$t('请输入代理账号')"></n-input>
            </n-form-item>
            <n-form-item :label="$t('密码')" path="password">
                <n-input v-model:value="params.password" :placeholder="$t('请输入密码')" type="password" show-password-on="click"></n-input>
            </n-form-item>
        </CustomForm>
    </CustomModal>
</template>
