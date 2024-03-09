<!--
 * @Author: your name
 * @Date: 2024-03-09 11:03:35
 * @LastEditors: your name
 * @LastEditTime: 2024-03-09 12:55:12
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\agentCenter\unlimitedAgents\agentCenterAgentList\components\resetPassword.vue
-->
<script setup lang="ts">
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import type { FormItemRule, FormRules } from 'naive-ui';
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
        title: [t('重置密码')],
    });

    const PARAMS = {
        type: '1', //密码类型
        newPassword: '', //新密码
        confirmPassword: '', //确认密码
    };

    const { formRef, submit } = useCustomForm();
    const { params, initParams } = useParams(PARAMS, props);

    // function validatePasswordStartWith(rule: FormItemRule, value: string): boolean {
    //     return !!params.value.newPassword && params.value.newPassword.startsWith(value) && params.value.newPassword.length >= value.length;
    // }

    function validatePasswordSame(rule: FormItemRule, value: string): boolean {
        return value === params.value.newPassword;
    }

    const rules = computed<FormRules>(() => {
        return {
            newPassword: [{ required: true, message: t('请输入新密码'), trigger: ['blur', 'input'] }],
            confirmPassword: [
                {
                    required: true,
                    message: '请再次输入密码',
                    trigger: ['input', 'blur'],
                },
                {
                    validator: validatePasswordSame,
                    message: '两次密码输入不一致',
                    trigger: ['blur', 'password-input'],
                },
            ],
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

    /**
     * @description: 初始化函数
     * @return {*}
     */
    const handleInit = () => {};
</script>

<template>
    <CustomModal
        v-model:show="showModal"
        :loading="modalLoading"
        :title="title"
        :handleInit="handleInit"
        :on-after-leave="close"
        @submit="submit"
        class="w-500">
        <CustomForm ref="formRef" :model="params" :rules="rules" require-mark-placement="left" @handle="createAgent">
            <n-form-item :label="$t('密码类型')">
                <n-radio-group v-model:value="params.type" name="radiogroup">
                    <n-space>
                        <n-radio value="1">登录密码</n-radio>
                        <n-radio value="2">资金密码</n-radio>
                    </n-space>
                </n-radio-group>
            </n-form-item>
            <n-form-item :label="$t('新密码')" path="newPassword">
                <n-input v-model:value="params.newPassword" type="password" :placeholder="$t('请输入新密码')" />
            </n-form-item>
            <n-form-item :label="$t('确认密码')" path="confirmPassword">
                <n-input v-model:value="params.confirmPassword" type="password" :disabled="!params.newPassword" :placeholder="$t('请输入确认密码')" />
            </n-form-item>
        </CustomForm>
    </CustomModal>
</template>
