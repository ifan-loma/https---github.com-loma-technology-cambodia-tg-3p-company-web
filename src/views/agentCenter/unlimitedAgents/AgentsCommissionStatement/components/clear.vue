<script setup lang="ts">
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import { putcommissionOperation } from '@/api';
    interface currentItem {
        operationCode: number | null;
        id: number | null;
        commissionAmount: number | null;
        agentAccount: string;
    }
    interface Props {
        show: boolean;
        curItemdetail: currentItem | any;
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

    const PARAMS: Partial<Request_API.commissionOperationParams> = {
        operationCode: null,
        id: null,
    };
    const { showModal, modalLoading, setModalLoading } = useCustomModal(props, emit);
    const { formRef, submit } = useCustomForm();
    const { params, handleInit } = useParams<Partial<Request_API.commissionOperationParams>>(PARAMS, props);

    const postData = async () => {
        setModalLoading(true);
        try {
            await putcommissionOperation({ params: params.value });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            showModal.value = false;
            emit('getData');
        } finally {
            setModalLoading(false);
        }
    };
</script>

<template>
    <CustomModal v-model:show="showModal" :loading="modalLoading" :title="$t('欠款清零')" :handleInit="handleInit" @submit="submit" class="w-500">
        <CustomForm ref="formRef" :model="params" require-mark-placement="left" @handle="postData">
            <n-form-item :label="$t('用户名')">{{ props.curItemdetail.commissionAmount }}</n-form-item>
            <n-form-item :label="$t('上月欠款')">{{ props.curItemdetail.agentAccount }}</n-form-item>
            <n-space justify="center">{{ $t('确认将该代理的欠款清零吗？') }}</n-space>
        </CustomForm>
    </CustomModal>
</template>
