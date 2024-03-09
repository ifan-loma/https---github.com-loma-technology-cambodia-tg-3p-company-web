<!--
 * @Author: your name
 * @Date: 2024-03-09 11:03:35
 * @LastEditors: your name
 * @LastEditTime: 2024-03-09 12:07:28
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\agentCenter\unlimitedAgents\agentCenterAgentList\components\adjustSuperiors.vue
-->
<script setup lang="ts">
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import type { FormRules } from 'naive-ui';
    interface Props {
        show: boolean;
        username: string;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
    }
    const props = withDefaults(defineProps<Props>(), {
        show: false,
        username: '123',
    });

    const emit = defineEmits<Emits>();

    const { t } = useI18n();

    const { title, showModal, modalLoading, setModalLoading } = useCustomModal(props, emit, {
        title: [t('调整上级')],
    });

    const PARAMS = {
        targetUsername: '',
        username: '',
    };

    const { formRef, submit } = useCustomForm();
    const { params, initParams } = useParams(PARAMS, props);

    const rules = computed<FormRules>(() => {
        return {
            targetUsername: [{ required: true, message: t('请输入目标用户名'), trigger: ['blur', 'input'] }],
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

    const handleInit = () => {
        params.value.username = props.username;
    };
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
            <n-form-item :label="$t('用户名')">
                <n-input v-model:value="params.username" disabled />
            </n-form-item>
            <n-form-item :label="$t('新上级')" path="targetUsername">
                <n-input v-model:value="params.targetUsername" :placeholder="$t('直接输入目标用户名')" />
            </n-form-item>
        </CustomForm>
    </CustomModal>
</template>
