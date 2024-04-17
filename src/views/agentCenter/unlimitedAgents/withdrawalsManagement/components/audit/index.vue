<!--
 * @Author: your name
 * @Date: 2024-04-04 09:04:01
 * @LastEditors: your name
 * @LastEditTime: 2024-04-16 11:49:52
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\agentCenter\unlimitedAgents\withdrawalsManagement\components\audit\index.vue
-->
<script setup lang="ts">
    import { updateAgentWithdrawalAudit } from '@/api';
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';

    import type { FormRules } from 'naive-ui';

    interface Props {
        show: boolean;
        id: string;
        auditStatus: string;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }

    const props = withDefaults(defineProps<Props>(), {
        show: true,
        id: '',
        auditStatus: '',
    });

    const emit = defineEmits<Emits>();

    const { t } = useI18n();

    const PARAMS: Request_API.overflowActionUpdateGarams = {
        id: 0,
        overflowStatus: 0,
        remark: '',
    };

    const { showModal, modalLoading, setModalLoading } = useCustomModal(props, emit, {
        title: '3123',
    });

    const { formRef, submit } = useCustomForm();
    const { params } = useParams<Request_API.overflowActionUpdateGarams>(PARAMS, props);

    const rules = computed<FormRules>(() => {
        return {
            remark: [{ required: true, message: t('请输入备注信息'), trigger: ['blur', 'input'] }],
        };
    });

    const postData = async () => {
        setModalLoading(true);
        try {
            await updateAgentWithdrawalAudit({ params: params.value });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            showModal.value = false;
            emit('getData');
        } finally {
            setModalLoading(false);
        }
    };

    const handleInit = () => {
        params.value.id = Number(props.id);
        params.value.overflowStatus = Number(props.auditStatus);
    };
</script>

<template>
    <CustomModal v-model:show="showModal" :loading="modalLoading" :title="title" class="w-500" @submit="submit" :handleInit="handleInit">
        <CustomForm ref="formRef" :model="params" :rules="rules" require-mark-placement="left" @handle="postData">
            <n-form-item :label="$t('备注')" path="remark">
                <n-input v-model:value="params.remark" type="textarea" :maxlength="200" :placeholder="$t('请输入备注')"></n-input>
            </n-form-item>
        </CustomForm>
    </CustomModal>
</template>
