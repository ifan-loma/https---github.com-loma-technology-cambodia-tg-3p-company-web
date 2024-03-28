<script setup lang="ts">
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import type { FormRules } from 'naive-ui';
    import { postupdateFinanciaOfflineDisbursement } from '@/api';
    interface Props {
        show: boolean;
        curItemdetail: Partial<Request_API.OnlineWithdrawalAccountManagementRes>;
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
        title: [t('解除绑定')],
    });

    const PARAMS: Request_API.UpdateFinanciaOfflineDisbursementParams = {
        withdrawalRemark: '',
        id: null,
        bindingStatus: 1,
    };

    const { formRef, submit } = useCustomForm();
    const { params, handleInit } = useParams<Request_API.UpdateFinanciaOfflineDisbursementParams>(PARAMS, props);

    const rules = computed<FormRules>(() => {
        return {
            withdrawalRemark: [{ required: true, message: t('请输入备注信息'), trigger: ['blur', 'input'] }],
        };
    });

    const postData = async () => {
        setModalLoading(true);
        try {
            await postupdateFinanciaOfflineDisbursement({ params: params.value });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            showModal.value = false;
            emit('getData');
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            showModal.value = false;
        } finally {
            setModalLoading(false);
        }
    };
</script>

<template>
    <CustomModal v-model:show="showModal" :loading="modalLoading" :title="title" :handleInit="handleInit" @submit="submit" class="w-500">
        <CustomForm ref="formRef" :model="params" :rules="rules" require-mark-placement="left" @handle="postData">
            <n-form-item :label="$t('备注信息')" path="withdrawalRemark">
                <n-input
                    rows="4"
                    v-model:value="params.withdrawalRemark"
                    type="textarea"
                    :placeholder="$t('请输入备注信息')"
                    :maxlength="50"
                    :minlength="2"
                    show-count />
            </n-form-item>
            <n-text class="text-5xl text-red-500">*{{ $t('无需审核，提交成功直接变更') }}！</n-text>
        </CustomForm>
    </CustomModal>
</template>
