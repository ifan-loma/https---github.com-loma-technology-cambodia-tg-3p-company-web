<script setup lang="ts">
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import { type FormRules } from 'naive-ui';
    import { putupdateQuotaManagementPage } from '@/api';
    import { cloneDeep } from 'lodash-es';
    interface Props {
        show: boolean;
        curItemdetail: Partial<Request_API.GetAllQuotaRes>;
        type: string;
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

    const PARAMS: Partial<Request_API.GetAllQuotaRes> = {
        operationCode: null,
        commissionAdjustmentAmount: null,
        finalAmount: null,
        id: null,
    };
    const { showModal, modalLoading, setModalLoading } = useCustomModal(props, emit);
    const { formRef, submit } = useCustomForm();
    const { params, generateParams } = useParams<Partial<Request_API.GetAllQuotaRes>>(PARAMS, props);

    const rules = computed<FormRules>(() => {
        return {
            remarks: [{ required: true, message: t('请输入备注信息'), trigger: ['blur', 'input'] }],
            depositAmountWarningRatio: [{ required: true, message: t('请输入'), trigger: ['blur', 'input'], type: 'number' }],
        };
    });

    const postData = async () => {
        setModalLoading(true);
        try {
            await putupdateQuotaManagementPage({ params: params.value });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            showModal.value = false;
            emit('getData');
        } finally {
            setModalLoading(false);
        }
    };
    const handleInit = () => {
        generateParams();
        params.value.depositAmount = '';
        params.value.depositAmountWarningRatio = 0;
    };
</script>

<template>
    <CustomModal v-model:show="showModal" :loading="modalLoading" :title="$t('发放佣金')" :handleInit="handleInit" @submit="submit" class="w-500">
        <CustomForm ref="formRef" :model="params" :rules="rules" require-mark-placement="left" @handle="postData">
            <template>
                <n-form-item :label="$t('发放佣金')">{{ props.curItemdetail.depositAmountWarningRatio }}</n-form-item>
                <n-form-item :label="$t('佣金调整')">
                    <n-input-number
                        class="w-100%"
                        v-model:value="params.commissionAdjustmentAmount"
                        :min="0"
                        :showButton="false"
                        :precision="2"
                        :max="100" />
                </n-form-item>
                <n-form-item :label="$t('最终佣金')">
                    <n-input-number class="w-100%" v-model:value="params.finalAmount" :min="0" :showButton="false" :precision="2" :max="100" />
                </n-form-item>
            </template>
        </CustomForm>
    </CustomModal>
</template>
