<!--
 * @Author: your name
 * @Date: 2024-04-04 09:04:01
 * @LastEditors: your name
 * @LastEditTime: 2024-04-17 13:22:07
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\agentCenter\unlimitedAgents\MemberOverflowRequestReview\component\audit\index.vue
-->
<script setup lang="ts">
    import { updateAgentOverflowAction } from '@/api';
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import type { FormRules } from 'naive-ui';

    interface Props {
        show: boolean;
        agentId: number;
        auditType: number;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }

    const props = withDefaults(defineProps<Props>(), {
        show: true,
        agentId: 0,
        auditType: 0,
    });

    const emit = defineEmits<Emits>();

    const { t } = useI18n();

    const PARAMS: Request_API.overflowActionUpdateGarams = {
        id: 0,
        overflowStatus: 0,
        remark: '',
    };

    const { showModal, modalLoading, setModalLoading } = useCustomModal(props, emit);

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
            await updateAgentOverflowAction({ params: params.value });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            showModal.value = false;
            emit('getData');
        } finally {
            setModalLoading(false);
        }
    };

    const OVERFLOWSTATUS = reactive({
        '2': t('审核通过'),
        '3': t('审核拒绝'),
    });

    const handleInit = () => {
        params.value.remark = '';
        params.value.id = props.agentId;
        params.value.overflowStatus = props.auditType;
    };
</script>

<template>
    <CustomModal
        v-model:show="showModal"
        :loading="modalLoading"
        :title="OVERFLOWSTATUS[props.auditType]"
        class="w-500"
        @submit="submit"
        :handleInit="handleInit">
        <CustomForm
            ref="formRef"
            :model="params"
            :rules="rules"
            require-mark-placement="left"
            label-align="left"
            label-placement="top"
            @handle="postData">
            <n-form-item :label="$t('提交审核信息')" path="remark">
                <n-input v-model:value="params.remark" type="textarea" :maxlength="200" show-count :placeholder="$t('请输入备注')"></n-input>
            </n-form-item>
        </CustomForm>
    </CustomModal>
</template>
