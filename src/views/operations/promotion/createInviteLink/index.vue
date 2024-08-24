<script setup lang="ts">
    import { addPromotionLinkList } from '@/api';
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import type { FormRules } from 'naive-ui';
    interface Props {
        show: boolean;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }
    const props = withDefaults(defineProps<Props>(), {
        show: false,
    });

    const emit = defineEmits<Emits>();

    const { t } = useI18n();

    const { title, showModal, modalLoading, setModalLoading } = useCustomModal(props, emit, {
        title: [t('新增')],
    });

    const PARAMS = {
        inviteLink: '', //推广链接
    };

    const { formRef, submit } = useCustomForm();
    const { params, initParams } = useParams(PARAMS);

    const rules = computed<FormRules>(() => {
        return {
            inviteLink: [{ required: true, message: t('请输入推广链接'), trigger: ['blur', 'input'] }],
        };
    });

    const close = () => initParams();

    const create = async () => {
        setModalLoading(true);
        try {
            await addPromotionLinkList({
                params: params.value,
            });
            emit('getData');
            window.$notification?.success({ title: t('新增成功'), duration: 1000 });
            showModal.value = false;
        } finally {
            setModalLoading(false);
        }
    };
</script>

<template>
    <CustomModal v-model:show="showModal" :loading="modalLoading" :title="title" :on-after-leave="close" @submit="submit" class="w-500">
        <CustomForm ref="formRef" :model="params" :rules="rules" require-mark-placement="left" @handle="create">
            <n-form-item :label="$t('推广链接')" path="inviteLink">
                <n-input v-model:value="params.inviteLink" :placeholder="$t('请输入推广链接')" />
            </n-form-item>
        </CustomForm>
    </CustomModal>
</template>
