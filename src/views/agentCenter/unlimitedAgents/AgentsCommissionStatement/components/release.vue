<script setup lang="ts">
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import { type FormRules } from 'naive-ui';
    import { putcommissionOperation } from '@/api';
    import { cloneDeep } from 'lodash-es';
    interface currentItem {
        operationCode: number | null;
        commissionAdjustmentAmount: number | null;
        finalAmount: number | null;
        id: number | null;
        commissionAmount: number | null;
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
        commissionAdjustmentAmount: null,
        finalAmount: null,
        id: null,
    };
    const { showModal, modalLoading, setModalLoading } = useCustomModal(props, emit);
    const { formRef, submit } = useCustomForm();
    const { params, handleInit } = useParams<Partial<Request_API.commissionOperationParams>>(PARAMS, props);

    const rules = computed<FormRules>(() => {
        return {
            commissionAdjustmentAmount: [{ required: true, message: t('请输入'), trigger: ['blur', 'input'], type: 'number' }],
        };
    });

    const postData = async () => {
        setModalLoading(true);
        try {
            const _params = cloneDeep(params.value);
            delete _params.finalAmount;
            await putcommissionOperation({ params: _params });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            showModal.value = false;
            emit('getData');
        } finally {
            setModalLoading(false);
        }
    };

    const handleBlur = (val: number) => {
        if (props.curItemdetail.commissionAmount !== null) {
            params.value.finalAmount = props.curItemdetail.commissionAmount - val;
        }
    };
</script>

<template>
    <CustomModal v-model:show="showModal" :loading="modalLoading" :title="$t('发放佣金')" :handleInit="handleInit" @submit="submit" class="w-500">
        <CustomForm ref="formRef" :model="params" :rules="rules" require-mark-placement="left" @handle="postData">
            <n-form-item :label="$t('发放佣金')">{{ props.curItemdetail.commissionAmount }}</n-form-item>
            <n-form-item :label="$t('佣金调整')" path="commissionAdjustmentAmount">
                <n-input-number
                    class="w-100%"
                    v-model:value="params.commissionAdjustmentAmount"
                    :min="0"
                    :showButton="false"
                    @update:value="handleBlur" />
            </n-form-item>
            <n-form-item :label="$t('最终佣金')">
                <n-input-number class="w-100%" v-model:value="params.finalAmount" :showButton="false" disabled />
            </n-form-item>
        </CustomForm>
    </CustomModal>
</template>
