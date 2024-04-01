<script setup lang="ts">
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import type { FormRules } from 'naive-ui';
    interface Props {
        show: boolean;
        agentType: string;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
    }
    const props = withDefaults(defineProps<Props>(), {
        show: false,
        agentType: '',
    });

    const emit = defineEmits<Emits>();

    const { t } = useI18n();

    const { showModal, modalLoading, setModalLoading } = useCustomModal(props, emit);

    const TITLE = {
        1: '转移下级',
        2: '转移会员',
    };
    const LABEL = {
        1: '选择区域代',
        2: '选择目标基层代理',
    };
    const PLACEHOLDER = {
        1: '请选择区域代',
        2: '请选择基层代',
    };
    const PARAMS = {
        agents: '',
    };

    const options = [];

    const { formRef, submit } = useCustomForm();
    const { params, initParams } = useParams(PARAMS);

    const rules = computed<FormRules>(() => {
        return {
            agents: [{ required: true, message: t('请选择区域代'), trigger: ['change'] }],
        };
    });

    const close = () => initParams();

    const transferAgent = async () => {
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
    <CustomModal
        v-model:show="showModal"
        :loading="modalLoading"
        :title="TITLE[props.agentType]"
        :on-after-leave="close"
        @submit="submit"
        class="w-500">
        <CustomForm ref="formRef" :model="params" :rules="rules" require-mark-placement="left" @handle="transferAgent">
            <n-form-item :label="LABEL[props.agentType]" path="rate">
                <n-select v-model:value="params.agents" :placeholder="PLACEHOLDER[props.agentType]" :options="options"></n-select>
            </n-form-item>
        </CustomForm>
    </CustomModal>
</template>
