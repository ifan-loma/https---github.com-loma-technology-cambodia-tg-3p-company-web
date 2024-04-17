<!--
 * @Author: your name
 * @Date: 2024-04-04 09:04:01
 * @LastEditors: your name
 * @LastEditTime: 2024-04-17 14:57:18
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\agentCenter\unlimitedAgents\withdrawalsManagement\components\audit\index.vue
-->
<script setup lang="ts">
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';

    import type { FormRules } from 'naive-ui';

    interface Props {
        show: boolean;
        id: number;
        auditType: number;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }

    const props = withDefaults(defineProps<Props>(), {
        show: true,
        id: 0,
        auditStatus: '',
    });

    const emit = defineEmits<Emits>();

    const { t } = useI18n();

    const PARAMS: any = {
        id: 0,
        overflowStatus: 0,
        remark: '',
        clientRemark: '',
    };

    const { showModal, modalLoading, setModalLoading } = useCustomModal(props, emit);

    const { formRef, submit } = useCustomForm();
    const { params } = useParams<any>(PARAMS, props);

    const rules = computed<FormRules>(() => {
        return {
            remark: [{ required: true, message: t('请输入备注信息'), trigger: ['blur', 'input'] }],
            clientRemark: [{ required: true, message: t('请输入客户端备注'), trigger: ['blur', 'input'] }],
        };
    });

    const postData = async () => {
        setModalLoading(true);
        try {
            window.$notification?.success({ title: t('待开发'), duration: 1000 });
            return;
            // await updateAgentWithdrawalAudit({ params: params.value });
            // window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            // showModal.value = false;
            // emit('getData');
        } finally {
            setModalLoading(false);
        }
    };

    const handleInit = () => {
        params.value.id = props.id;
        params.value.overflowStatus = props.auditType;
    };
</script>

<template>
    <CustomModal v-model:show="showModal" :loading="modalLoading" :title="$t('提交确认')" class="w-500" @submit="submit" :handleInit="handleInit">
        <CustomForm
            ref="formRef"
            :model="params"
            :rules="rules"
            require-mark-placement="left"
            label-align="left"
            label-placement="top"
            @handle="postData">
            <n-form-item :label="$t('提交审核信息')" :path="auditType === 2 ? '' : 'remark'">
                <n-input v-model:value="params.remark" type="textarea" :maxlength="50" :placeholder="$t('请输入备注信息')"></n-input>
            </n-form-item>
            <n-form-item :label="$t('客户端备注')" v-if="auditType === 3" path="clientRemark">
                <n-input v-model:value="params.clientRemark" type="textarea" :maxlength="50" :placeholder="$t('请输入客户端备注')"></n-input>
            </n-form-item>
        </CustomForm>
    </CustomModal>
</template>
