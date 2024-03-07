<script setup lang="ts">
    import type { FormRules } from 'naive-ui';
    import { useCustomModal, useCustomForm, useParams } from '@/hooks';
    interface Props {
        show: boolean;
        label: string;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
    }
    const props = withDefaults(defineProps<Props>(), {
        show: false,
        label: '',
    });

    const emit = defineEmits<Emits>();

    const { t } = useI18n();

    const { title, showModal, modalLoading, setModalLoading } = useCustomModal(props, emit);

    const PARAMS = {
        rate: '',
    };

    const { formRef, submit } = useCustomForm();
    const { params, initParams } = useParams<Request_API.ResetPasswordParams>(PARAMS);

    const rules = computed<FormRules>(() => {
        return {
            rate: [{ required: true, message: t('请选择区域代'), trigger: ['change'] }],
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
            <n-form-item :label="props.label" path="rate">
                <n-select></n-select>
            </n-form-item>
        </CustomForm>
    </CustomModal>
</template>
